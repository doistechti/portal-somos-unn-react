import { Linkedin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MemberData } from './MemberProfile';


interface MembersProps {
  onMemberClick: (member: MemberData) => void;
}

export function Members({ onMemberClick }: MembersProps) {
  const members: MemberData[] = [
    {
      name: 'Ana Silva',
      role: 'CEO & Fundadora',
      company: 'TechStart Solutions',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4MDIyMzg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      bio: 'Empreendedora apaixonada por tecnologia e inovação. Com mais de 10 anos de experiência no mercado tech, fundei a TechStart Solutions para ajudar empresas na transformação digital.',
      companyDescription: 'A TechStart Solutions é uma consultoria especializada em transformação digital, ajudando empresas de todos os portes a modernizarem seus processos e adotarem novas tecnologias.',
      location: 'São Paulo, SP',
      memberSince: 'Janeiro 2024',
      expertise: ['Transformação Digital', 'Gestão de TI', 'Inovação', 'Liderança'],
      social: {
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com',
        email: 'ana.silva@techstart.com',
        website: 'https://techstart.com'
      }
    },
    {
      name: 'Carlos Mendes',
      role: 'Diretor Comercial',
      company: 'Innovate Corp',
      image: 'https://images.unsplash.com/photo-1598268012815-ae21095df31b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjgwNTIzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      bio: 'Especialista em vendas B2B com foco em soluções corporativas. Ajudo empresas a estruturarem seus processos comerciais e alcançarem resultados consistentes.',
      companyDescription: 'A Innovate Corp oferece soluções inovadoras para otimização de processos empresariais, com foco em aumentar a produtividade e reduzir custos operacionais.',
      location: 'Rio de Janeiro, RJ',
      memberSince: 'Fevereiro 2024',
      expertise: ['Vendas B2B', 'Gestão Comercial', 'Negociação', 'Estratégia'],
      social: {
        linkedin: 'https://linkedin.com',
        email: 'carlos.mendes@innovate.com',
        website: 'https://innovate.com'
      }
    },
    {
      name: 'Patricia Costa',
      role: 'Empreendedora Digital',
      company: 'Marketing Pro',
      image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2Nzk5MTI1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      bio: 'Especialista em marketing digital e crescimento de negócios online. Ajudo empreendedores a construírem presença digital forte e gerarem resultados consistentes.',
      companyDescription: 'Marketing Pro é uma agência boutique especializada em estratégias de marketing digital para pequenas e médias empresas que querem crescer online.',
      location: 'Belo Horizonte, MG',
      memberSince: 'Março 2024',
      expertise: ['Marketing Digital', 'Growth', 'Redes Sociais', 'Branding'],
      social: {
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com',
        email: 'patricia@marketingpro.com',
        website: 'https://marketingpro.com'
      }
    },
    {
      name: 'Ricardo Santos',
      role: 'Consultor de Negócios',
      company: 'Growth Partners',
      image: 'https://images.unsplash.com/photo-1737574821698-862e77f044c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRyZXByZW5ldXIlMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjgwNjQ1OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      bio: 'Consultor empresarial com experiência em reestruturação e crescimento de empresas. Especialista em estratégia e planejamento financeiro.',
      companyDescription: 'Growth Partners auxilia empresas em fase de crescimento a estruturarem seus processos, finanças e estratégias para escalarem de forma sustentável.',
      location: 'São Paulo, SP',
      memberSince: 'Janeiro 2024',
      expertise: ['Consultoria', 'Estratégia', 'Finanças', 'Planejamento'],
      social: {
        linkedin: 'https://linkedin.com',
        email: 'ricardo@growthpartners.com',
        website: 'https://growthpartners.com'
      }
    },
    {
      name: 'Juliana Oliveira',
      role: 'Fundadora',
      company: 'EcoVida Sustentável',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY4MDIyMzg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      bio: 'Empreendedora social dedicada a criar negócios sustentáveis. Fundei a EcoVida para promover práticas empresariais conscientes e responsáveis.',
      companyDescription: 'EcoVida Sustentável oferece consultoria em sustentabilidade empresarial, ajudando organizações a adotarem práticas ESG e reduzirem seu impacto ambiental.',
      location: 'Curitiba, PR',
      memberSince: 'Abril 2024',
      expertise: ['Sustentabilidade', 'ESG', 'Impacto Social', 'Consultoria'],
      social: {
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com',
        email: 'juliana@ecovida.com',
        website: 'https://ecovida.com'
      }
    },
    {
      name: 'Fernando Lima',
      role: 'CEO',
      company: 'Finance Plus',
      image: 'https://images.unsplash.com/photo-1598268012815-ae21095df31b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjgwNTIzMzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      bio: 'Especialista em planejamento financeiro e investimentos. Com mais de 15 anos no mercado financeiro, ajudo empreendedores a organizarem suas finanças.',
      companyDescription: 'Finance Plus é uma consultoria financeira que auxilia empresários e profissionais liberais no planejamento financeiro pessoal e empresarial.',
      location: 'São Paulo, SP',
      memberSince: 'Fevereiro 2024',
      expertise: ['Finanças', 'Investimentos', 'Planejamento', 'Controladoria'],
      social: {
        linkedin: 'https://linkedin.com',
        email: 'fernando@financeplus.com',
        website: 'https://financeplus.com'
      }
    },
    {
      name: 'Mariana Rocha',
      role: 'Diretora de Inovação',
      company: 'Digital Hub',
      image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2Nzk5MTI1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      bio: 'Líder em inovação e transformação digital. Especialista em implementar processos ágeis e cultura de inovação em empresas tradicionais.',
      companyDescription: 'Digital Hub conecta startups e empresas tradicionais, promovendo inovação aberta e parcerias estratégicas para aceleração de negócios.',
      location: 'Porto Alegre, RS',
      memberSince: 'Março 2024',
      expertise: ['Inovação', 'Metodologias Ágeis', 'Digital', 'Transformação'],
      social: {
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com',
        email: 'mariana@digitalhub.com',
        website: 'https://digitalhub.com'
      }
    },
    {
      name: 'Bruno Almeida',
      role: 'Empreendedor',
      company: 'Startup Labs',
      image: 'https://images.unsplash.com/photo-1737574821698-862e77f044c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRyZXByZW5ldXIlMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjgwNjQ1OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      bio: 'Fundador e mentor de startups. Apaixonado por ajudar novos empreendedores a transformarem suas ideias em negócios de sucesso.',
      companyDescription: 'Startup Labs é uma aceleradora que oferece mentoria, capital e networking para startups em estágio inicial, focando em tecnologia e inovação.',
      location: 'Florianópolis, SC',
      memberSince: 'Janeiro 2024',
      expertise: ['Startups', 'Mentoria', 'Venture Capital', 'Empreendedorismo'],
      social: {
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com',
        email: 'bruno@startuplabs.com',
        website: 'https://startuplabs.com'
      }
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Membros da UNN
          </h2>
          <p className="text-lg text-gray-600">
            Conheça alguns dos empreendedores que fazem parte da nossa comunidade
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
          {members.map((member, index) => (
            <div 
              key={index}
              onClick={() => onMemberClick(member)}
              className="bg-white rounded-xl p-4 md:p-6 text-center hover:shadow-lg transition-all duration-300 group border border-gray-100 cursor-pointer"
            >
              <div className="relative mb-4">
                <div className="w-24 h-24 md:w-28 md:h-28 mx-auto rounded-full overflow-hidden border-4 border-gray-100 group-hover:border-blue-200 transition-colors">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-1/2 translate-x-12 md:translate-x-14 bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <Linkedin size={16} className="text-white" />
                </div>
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-1 text-sm md:text-base">
                {member.name}
              </h3>
              <p className="text-xs md:text-sm text-gray-600 mb-1">
                {member.role}
              </p>
              <p className="text-xs text-gray-500">
                {member.company}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Junte-se a mais de <span className="font-bold text-blue-600">500+ empreendedores</span> ativos na comunidade
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:opacity-90 transition-opacity font-semibold">
            Conheça todos os membros
          </button>
        </div>
      </div>
    </section>
  );
}
