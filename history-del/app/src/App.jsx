import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/AppLayout";

// Pages
import DashboardPage from "./pages/DashboardPage";
import DocsPage from "./pages/DocsPage";
import AgentListPage from "./pages/agents/AgentListPage";
import AgentDetailPage from "./pages/agents/AgentDetailPage";
import CreateAgentPage from "./pages/agents/CreateAgentPage";
import SkillListPage from "./pages/skills/SkillListPage";
import SkillDetailPage from "./pages/skills/SkillDetailPage";
import CreateSkillPage from "./pages/skills/CreateSkillPage";
import ToolRegistryPage from "./pages/tools/ToolRegistryPage";
import ToolDetailPage from "./pages/tools/ToolDetailPage";
import McpServersPage from "./pages/tools/McpServersPage";
import McpServerDetailPage from "./pages/tools/McpServerDetailPage";
import ConversationDetailPage from "./pages/conversations/ConversationDetailPage";
import ConversationListPage from "./pages/conversations/ConversationListPage";
import SecurityPoliciesPage from "./pages/security/SecurityPoliciesPage";
import AuditLogPage from "./pages/security/AuditLogPage";
import CompliancePage from "./pages/security/CompliancePage";
import BillingPage from "./pages/billing/BillingPage";
import GeneralSettingsPage from "./pages/settings/GeneralSettingsPage";
import ModelSettingsPage from "./pages/settings/ModelSettingsPage";
import ChannelSettingsPage from "./pages/settings/ChannelSettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/changelog" element={<Navigate to="/docs?id=changelog" replace />} />
        <Route path="/*" element={
          <AppLayout>
            <Routes>
              {/* Dashboard */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />

              {/* Agents */}
              <Route path="/agents" element={<AgentListPage />} />
              <Route path="/agents/new" element={<CreateAgentPage />} />
              <Route path="/agents/:id" element={<AgentDetailPage />} />
              <Route path="/agents/:id/edit" element={<CreateAgentPage />} />

              {/* Skills */}
              <Route path="/skills" element={<SkillListPage />} />
              <Route path="/skills/new" element={<CreateSkillPage />} />
              <Route path="/skills/:id" element={<SkillDetailPage />} />

              {/* Tools & MCP */}
              <Route path="/tools" element={<Navigate to="/tools/registry" replace />} />
              <Route path="/tools/registry" element={<ToolRegistryPage />} />
              <Route path="/tools/mcp" element={<McpServersPage />} />
              <Route path="/tools/mcp/:id" element={<McpServerDetailPage />} />
              <Route path="/tools/:id" element={<ToolDetailPage />} />

              {/* Conversations (对话) */}
              <Route path="/conversations" element={<ConversationListPage />} />
              <Route path="/conversations/:id" element={<ConversationDetailPage />} />

              {/* Security */}
              <Route path="/security" element={<Navigate to="/security/policies" replace />} />
              <Route path="/security/policies" element={<SecurityPoliciesPage />} />
              <Route path="/security/audit" element={<AuditLogPage />} />
              <Route path="/security/compliance" element={<CompliancePage />} />

              {/* Billing */}
              <Route path="/billing" element={<BillingPage />} />

              {/* Settings */}
              <Route path="/settings" element={<Navigate to="/settings/general" replace />} />
              <Route path="/settings/general" element={<GeneralSettingsPage />} />
              <Route path="/settings/models" element={<ModelSettingsPage />} />
              <Route path="/settings/channels" element={<ChannelSettingsPage />} />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AppLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}
