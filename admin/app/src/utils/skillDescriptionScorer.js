export function scoreSkillDescription(description, name = "", allowedTools = []) {
  if (!description) {
    return {
      totalScore: 0,
      level: "poor",
      dimensions: [
        { key: "action", label: "行动导向", score: 0, max: 30, passed: false, deductionLabel: "缺少触发场景", deductionReason: "未说明\"何时使用\"" },
        { key: "scenario", label: "使用场景明确", score: 0, max: 25, passed: false, deductionLabel: "功能罗列风格", deductionReason: "未列举具体场景" },
        { key: "capability", label: "包含核心能力词", score: 0, max: 20, passed: false, deductionLabel: "缺少关键能力", deductionReason: "未提及核心功能" },
        { key: "boundary", label: "边界说明", score: 0, max: 15, passed: false, deductionLabel: "缺少边界说明", deductionReason: "未说明\"不适用场景\"" },
        { key: "length", label: "字数适中", score: 0, max: 10, passed: false, deductionLabel: "字数过少", deductionReason: "描述过于简短" },
      ]
    };
  }

  const text = description.toLowerCase();
  let totalScore = 0;
  const dimensions = [];

  // 1. 行动导向 (Action-Oriented) - Max 30
  // Checks if it contains phrases like "当用户需要...时", "用于...", "用来..."
  const actionRegex = /(当用户.*?需要|用于|用来|为了|协助.*?进行)/;
  let actionScore = 0;
  let actionPassed = false;
  let actionDeductionLabel = "";
  let actionDeductionReason = "";

  if (actionRegex.test(text)) {
    actionScore = 30;
    actionPassed = true;
  } else {
    actionScore = 10; // Partial score
    actionDeductionLabel = "缺少触发场景";
    actionDeductionReason = "未说明\"何时使用\"（建议使用\"当用户需要...时\"句式）";
  }
  totalScore += actionScore;
  dimensions.push({ key: "action", label: "行动导向", score: actionScore, max: 30, passed: actionPassed, deductionLabel: actionDeductionLabel, deductionReason: actionDeductionReason, bonusLabel: "明确触发时机" });

  // 2. 使用场景明确 (Clear Scenarios) - Max 25
  const scenarioRegex = /(场景|例如|比如|适用|如.*?\、|：.*?\、.*?\、)/;
  let scenarioScore = 0;
  let scenarioPassed = false;
  let scenarioDeductionLabel = "";
  let scenarioDeductionReason = "";

  if (scenarioRegex.test(text)) {
    scenarioScore = 25;
    scenarioPassed = true;
  } else {
    scenarioScore = 0;
    scenarioDeductionLabel = "功能罗列风格";
    scenarioDeductionReason = "列举特征而非使用时机（缺少具体的业务场景）";
  }
  totalScore += scenarioScore;
  dimensions.push({ key: "scenario", label: "使用场景明确", score: scenarioScore, max: 25, passed: scenarioPassed, deductionLabel: scenarioDeductionLabel, deductionReason: scenarioDeductionReason, bonusLabel: "列举具体场景" });

  // 3. 包含核心能力词 (Core Capabilities) - Max 20
  let capabilityScore = 0;
  let capabilityPassed = false;
  let capabilityDeductionLabel = "";
  let capabilityDeductionReason = "";

  // Simply check if name is mentioned, or tool names / common capabilities
  const nameWords = (name || "").replace(/[-_]/g, " ").toLowerCase().split(" ").filter(w => w.length > 1);
  const toolWords = allowedTools.map(t => (t || "").toLowerCase().split("(")[0]); 
  const coreWords = [...nameWords, ...toolWords, "查询", "分析", "生成", "读取", "搜索", "执行", "处理", "获取", "诊断"];
  
  const matchedCoreWords = coreWords.filter(w => text.includes(w));
  
  if (matchedCoreWords.length > 0) {
    capabilityScore = 20;
    capabilityPassed = true;
  } else {
    capabilityScore = 5;
    capabilityDeductionLabel = "缺少能力抓手";
    capabilityDeductionReason = "未提及核心功能或工具动作";
  }
  totalScore += capabilityScore;
  dimensions.push({ key: "capability", label: "包含核心能力词", score: capabilityScore, max: 20, passed: capabilityPassed, deductionLabel: capabilityDeductionLabel, deductionReason: capabilityDeductionReason, bonusLabel: "包含关键能力词" });

  // 4. 边界说明 (Boundary Definition) - Max 15
  const boundaryRegex = /(不适用|不要|不能|除外|仅限|排除|无法|不支持)/;
  let boundaryScore = 0;
  let boundaryPassed = false;
  let boundaryDeductionLabel = "";
  let boundaryDeductionReason = "";

  if (boundaryRegex.test(text)) {
    boundaryScore = 15;
    boundaryPassed = true;
  } else {
    boundaryScore = 2;
    boundaryDeductionLabel = "缺少边界说明";
    boundaryDeductionReason = "未说明\"不适用场景\"，容易引起模型幻觉调用";
  }
  totalScore += boundaryScore;
  dimensions.push({ key: "boundary", label: "边界说明", score: boundaryScore, max: 15, passed: boundaryPassed, deductionLabel: boundaryDeductionLabel, deductionReason: boundaryDeductionReason, bonusLabel: "明确能力边界" });

  // 5. 字数适中 (Optimal Length) - Max 10
  let lengthScore = 0;
  let lengthPassed = false;
  let lengthDeductionLabel = "";
  let lengthDeductionReason = "";
  
  const charLength = description.length;
  if (charLength >= 50 && charLength <= 500) {
    lengthScore = 10;
    lengthPassed = true;
  } else if (charLength < 50) {
    lengthScore = Math.floor((charLength / 50) * 10);
    lengthDeductionLabel = "字数过少";
    lengthDeductionReason = `当前 ${charLength} 字符，建议扩充至 50 字符以上`;
  } else {
    // > 500
    lengthScore = Math.max(0, 10 - Math.floor((charLength - 500) / 50));
    lengthDeductionLabel = "声明体积过大";
    lengthDeductionReason = `当前 ${charLength} 字符，建议精简至 500 字符以内`;
  }
  totalScore += lengthScore;
  dimensions.push({ key: "length", label: "字数适中", score: lengthScore, max: 10, passed: lengthPassed, deductionLabel: lengthDeductionLabel, deductionReason: lengthDeductionReason, bonusLabel: "长度合理" });

  let level = "poor";
  if (totalScore >= 71) {
    level = "good";
  } else if (totalScore >= 41) {
    level = "fair";
  }

  return {
    totalScore,
    level, // 'poor' | 'fair' | 'good'
    dimensions
  };
}
