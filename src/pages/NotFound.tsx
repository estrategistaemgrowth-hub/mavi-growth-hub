import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <>
      <SEO
        title="Página não encontrada"
        description="A página que você está procurando não foi encontrada."
        noindex={true}
      />
      <div className="min-h-screen bg-mavi-black flex items-center justify-center px-4">
        <div className="text-center max-w-2xl mx-auto animate-fade-in">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-7xl md:text-8xl font-semibold tabular-nums tracking-tight text-muted-foreground leading-none select-none">
              404
            </h1>
          </div>

          {/* Message */}
          <h2 className="text-2xl md:text-4xl font-semibold text-mavi-white mb-4">
            Página não encontrada
          </h2>
          <p className="text-mavi-white/70 text-lg mb-8 max-w-md mx-auto">
            A página que você está procurando pode ter sido removida, renomeada ou está temporariamente indisponível.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="hero" size="lg">
              <Link to="/">
                <Home className="w-4 h-4" strokeWidth={1.5} />
                Voltar ao início
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <Link to="/contato">
                <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                Fale conosco
              </Link>
            </Button>
          </div>

          {/* Quick Links */}
          <div className="mt-12 pt-8 border-t border-mavi-white/10">
            <p className="text-mavi-white/50 text-sm mb-4">Links úteis:</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/servicos" className="text-primary hover:text-primary/80 transition-colors text-sm">
                Serviços
              </Link>
              <Link to="/cases" className="text-primary hover:text-primary/80 transition-colors text-sm">
                Cases
              </Link>
              <Link to="/sobre" className="text-primary hover:text-primary/80 transition-colors text-sm">
                Sobre
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
