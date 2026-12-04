import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Sobre from "./pages/Sobre";
import Servicos from "./pages/Servicos";
import Cases from "./pages/Cases";
import Contato from "./pages/Contato";
import ServicoEcommerce from "./pages/servicos/Ecommerce";
import ServicoPerformance from "./pages/servicos/Performance";
import ServicoRedesSociais from "./pages/servicos/RedesSociais";
import ServicoMarketplaces from "./pages/servicos/Marketplaces";
import ServicoSites from "./pages/servicos/Sites";
import ServicoAutomacao from "./pages/servicos/Automacao";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminBlog from "./pages/admin/AdminBlog";
import AdminBlogEditor from "./pages/admin/AdminBlogEditor";
import Segmentos from "./pages/Segmentos";
import SegmentoImobiliarias from "./pages/segmentos/Imobiliarias";
import SegmentoIndustria from "./pages/segmentos/Industria";
import SegmentoSaudeEstetica from "./pages/segmentos/SaudeEstetica";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";
import TermosUso from "./pages/TermosUso";
import NotFound from "./pages/NotFound";
import DiagnosticoGratuito from "./pages/DiagnosticoGratuito";
import Assessment from "./pages/Assessment";
import AssessoriaEcommerce from "./pages/AssessoriaEcommerce";
import AdminAssessment from "./pages/admin/AdminAssessment";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { usePageTracking } from "./hooks/usePageTracking";

const queryClient = new QueryClient();

function PageTracker() {
  usePageTracking();
  return null;
}

// Providers e rotas separados do BrowserRouter para o prerender (src/entry-server.tsx)
// renderizar a mesma árvore com StaticRouter.
export const AppProviders = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {children}
    </TooltipProvider>
  </QueryClientProvider>
);

export const AppRoutes = () => (
      <>
        <PageTracker />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/servicos/ecommerce" element={<ServicoEcommerce />} />
          <Route
            path="/servicos/performance"
            element={<ServicoPerformance />}
          />
          <Route
            path="/servicos/redes-sociais"
            element={<ServicoRedesSociais />}
          />
          <Route
            path="/servicos/marketplaces"
            element={<ServicoMarketplaces />}
          />
          <Route path="/servicos/sites" element={<ServicoSites />} />
          <Route path="/servicos/setor-virtual" element={<ServicoAutomacao />} />
          {/* Serviços descontinuados: links antigos e do Google caem no serviço mais próximo */}
          <Route path="/servicos/automacao" element={<Navigate to="/servicos/setor-virtual" replace />} />
          <Route path="/servicos/micro-saas" element={<Navigate to="/servicos" replace />} />
          <Route path="/segmentos" element={<Segmentos />} />
          <Route path="/segmentos/imobiliarias" element={<SegmentoImobiliarias />} />
          <Route path="/segmentos/industria" element={<SegmentoIndustria />} />
          <Route path="/segmentos/saude-estetica" element={<SegmentoSaudeEstetica />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/blog" element={<AdminBlog />} />
          <Route path="/admin/blog/novo" element={<AdminBlogEditor />} />
          <Route path="/admin/blog/editar/:id" element={<AdminBlogEditor />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/hubrs-crm" element={<Navigate to="/servicos/setor-virtual" replace />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/privacidade" element={<PoliticaPrivacidade />} />
          <Route path="/termos" element={<TermosUso />} />
          <Route path="/diagnostico-gratuito" element={<DiagnosticoGratuito />} />
          <Route path="/diagnostico" element={<Navigate to="/diagnostico-gratuito" replace />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/assessoria-ecommerce" element={<AssessoriaEcommerce />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/assessment" element={<AdminAssessment />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </>
);

const App = () => (
  <AppProviders>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
