import { cn } from "@/lib/utils";

// Client logos - First row (8 logos)
import logoLumistore from "@/assets/clients/lumi-store.png";
import logoNuvemshop from "@/assets/clients/nuvemshop.png";
import logoTray from "@/assets/clients/tray.png";
import logoBling from "@/assets/clients/bling.png";
import logoProolhar from "@/assets/clients/pro-olhar.png";
import logoRdstation from "@/assets/clients/rd-station.png";
import logoItaivan from "@/assets/clients/itaivan.png";
import logoAstron from "@/assets/clients/astron-members.png";

// Client logos - Second row (8 logos)
import logoImunizadora from "@/assets/clients/imunizadora-jaragua.png";
import logoBolicheJaragua from "@/assets/clients/boliche-jaragua.png";
import logoSuperTreis from "@/assets/clients/super-treis.png";
import logoNordestinaMoveis from "@/assets/clients/nordestina-moveis.png";
import logoMagazineTicTac from "@/assets/clients/magazine-tic-tac.png";
import logoPullaBulla from "@/assets/clients/pulla-bulla.png";
import logoPedalaAi from "@/assets/clients/pedala-ai.png";
import logoImobiliariaPradi from "@/assets/clients/imobiliaria-pradi.png";

const firstRowLogos = [
  { name: "Lumi Store", logo: logoLumistore },
  { name: "Nuvemshop", logo: logoNuvemshop },
  { name: "Tray", logo: logoTray },
  { name: "Bling", logo: logoBling },
  { name: "Pro Olhar", logo: logoProolhar },
  { name: "RD Station", logo: logoRdstation },
  { name: "Itaivan", logo: logoItaivan },
  { name: "Astron Members", logo: logoAstron },
];

const secondRowLogos = [
  { name: "Imunizadora Jaraguá", logo: logoImunizadora },
  { name: "Boliche Jaraguá", logo: logoBolicheJaragua },
  { name: "Super Treis", logo: logoSuperTreis },
  { name: "Nordestina Móveis", logo: logoNordestinaMoveis },
  { name: "Magazine Tic Tac", logo: logoMagazineTicTac },
  { name: "Pulla Bulla", logo: logoPullaBulla },
  { name: "Pedala Aí", logo: logoPedalaAi },
  { name: "Imobiliária Pradi", logo: logoImobiliariaPradi },
];

interface LogoCarouselProps {
  className?: string;
}

/** Grade fixa de logos de clientes (antes era uma faixa rolando em loop). */
export function LogoCarousel({ className }: LogoCarouselProps) {
  return (
    <div className={cn("container-mavi grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-8", className)}>
      {[...firstRowLogos, ...secondRowLogos].map((client) => (
        <div key={client.name} className="flex h-14 items-center justify-center opacity-70 grayscale transition-[filter,opacity] duration-200 hover:opacity-100 hover:grayscale-0">
          <img
            src={client.logo}
            alt={client.name}
            loading="lazy"
            className="max-h-12 w-auto max-w-[140px] object-contain mix-blend-multiply"
            onError={(e) => {
              const parent = e.currentTarget.parentElement as HTMLElement | null;
              if (parent) parent.style.display = "none";
            }}
          />
        </div>
      ))}
    </div>
  );
}
