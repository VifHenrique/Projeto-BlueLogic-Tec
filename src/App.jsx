import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { 
  Code, 
  Cloud, 
  Cog, 
  Monitor, 
  TrendingDown, 
  Users, 
  ArrowRight, 
  CheckCircle, 
  Mail, 
  Phone, 
  MapPin,
  Menu,
  X,
  ChevronDown,
  User
} from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './App.css'

// Importando as imagens
import heroImage from './assets/X0FjkrTTdg6Z.jpg'
import devImage from './assets/Up7yCBqA5lRQ.webp'
import teamImage from './assets/kpgua0rtiXl9.jpg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, 100])
  const y2 = useTransform(scrollY, [0, 300], [0, -100])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'portfolio', 'technologies', 'blog', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Desenvolvimento de Software e Web",
      description: "Criamos aplicações sob medida que se alinham perfeitamente às suas necessidades de negócio, utilizando as mais recentes tecnologias e metodologias ágeis."
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: "Automação e IA/Agentes",
      description: "Desenvolvemos agentes inteligentes e soluções de automação com IA para otimizar processos e criar melhorias inovadoras em seus sistemas."
    },

    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Suporte Técnico Completo",
      description: "Prestamos suporte especializado para software, sites de clientes e sistemas internos, garantindo operação contínua e eficiente."
    },
    {
      icon: <TrendingDown className="w-8 h-8" />,
      title: "Otimização e Redução de Custos",
      description: "Identificamos oportunidades de otimização em infraestrutura e processos para reduzir custos operacionais significativamente."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "DevOps e Consultoria",
      description: "Implementamos práticas DevOps e oferecemos consultoria estratégica para modernizar e otimizar sua infraestrutura de TI."
    },
    {
      icon: <User className="w-8 h-8" />,
      title: "Infraestrutura Cloud",
      description: "Implementamos soluções em Cloud Computing e oferecemos consultoria especializada para escalar, proteger e otimizar sua infraestrutura na nuvem."
    }
  ]

  const technologies = [
    "React", "Node.js", "Python", "Django", "Flask", "AWS", "Azure", "Docker", 
    "Kubernetes", "PostgreSQL", "MongoDB", "Jenkins", "Terraform", "Grafana",
    "OpenAI", "LangChain", "TensorFlow", "PyTorch", "Hugging Face", "AutoGen"
  ]

  const portfolioItems = [
    {
      title: "Implementação de Agentes IA para Atendimento",
      description: "Desenvolvimento de agentes inteligentes que automatizaram 80% do atendimento ao cliente de uma empresa de e-commerce.",
      results: ["80% automação do atendimento", "50% redução no tempo de resposta", "Maior satisfação do cliente"]
    },

    {
      title: "Suporte Completo para Plataforma SaaS",
      description: "Prestação de suporte técnico contínuo para software e sites de cliente, garantindo operação sem interrupções.",
      results: ["Zero downtime em 6 meses", "Tempo de resolução < 2h", "Atualizações automáticas implementadas"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-white">BlueLogicTec</h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {['home', 'about', 'services', 'portfolio', 'technologies', 'blog', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeSection === item 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-400 hover:text-white"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-800">
              {['home', 'about', 'services', 'portfolio', 'technologies', 'blog', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-slate-900/80 z-10"></div>
          <img 
            src={heroImage} 
            alt="Desenvolvimento de Software" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Inovação que <span className="text-blue-400">Transforma</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8"
          >
            Soluções Digitais para o Futuro da Sua Empresa
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto"
          >
            Especialistas em desenvolvimento de software, web, automação, IA/agentes, DevOps e infraestrutura cloud. 
            Oferecemos otimização de ambientes cloud e suporte completo a software e sites.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
              onClick={() => scrollToSection('services')}
            >
              Descubra Nossas Soluções <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3"
              onClick={() => scrollToSection('contact')}
            >
              Fale Conosco
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Sobre Nós</h2>
              <p className="text-gray-300 text-lg mb-6">
                Na vanguarda da transformação digital, somos uma equipe apaixonada por tecnologia e inovação, 
                dedicada a impulsionar o sucesso dos nossos clientes. Com vasta experiência em desenvolvimento de software, 
                criação de agentes inteligentes com IA, infraestrutura cloud e suporte técnico especializado, oferecemos 
                soluções personalizadas que atendem às necessidades específicas de cada negócio.
              </p>
              <p className="text-gray-300 text-lg">
                Nosso foco está em melhorias contínuas de infraestrutura cloud, 
                redução significativa de custos operacionais e prestação de suporte completo para software e sites de clientes. 
                Acreditamos que a combinação de IA, automação e expertise técnica é fundamental para garantir um futuro 
                mais eficiente e competitivo para sua empresa.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src={teamImage} 
                alt="Nossa Equipe" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent rounded-lg"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nossos Serviços</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Oferecemos um portfólio abrangente de serviços projetados para otimizar suas operações, 
              impulsionar a inovação e garantir a robustez de sua infraestrutura tecnológica.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="text-blue-400 mb-4">
                      {service.icon}
                    </div>
                    <CardTitle className="text-white">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-300">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Cases de Sucesso</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Nossa experiência é comprovada por uma série de projetos bem-sucedidos que transformaram 
              os desafios de nossos clientes em oportunidades de crescimento e eficiência.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-900 border-slate-700 h-full">
                  <CardHeader>
                    <CardTitle className="text-white">{item.title}</CardTitle>
                    <CardDescription className="text-gray-300">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {item.results.map((result, resultIndex) => (
                        <div key={resultIndex} className="flex items-center text-green-400">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          <span className="text-sm">{result}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section id="technologies" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tecnologias</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Nossa expertise é construída sobre uma base sólida das mais modernas e eficientes 
              tecnologias do mercado.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {technologies.map((tech, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 text-sm"
              >
                {tech}
              </Badge>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Blog e Insights</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Compartilhamos conhecimento, tendências e insights sobre o universo da tecnologia, 
              desenvolvimento de software e inovação.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "IA e Agentes Inteligentes: Revolucionando o Atendimento",
                excerpt: "Como implementar agentes de IA para automatizar processos e melhorar a experiência do cliente."
              },
              {
                title: "Contratos Cloud: Estratégias para Redução Contínua de Custos",
                excerpt: "Descubra como estabelecer contratos eficazes para otimização permanente de infraestrutura cloud."
              },
              {
                title: "Suporte Técnico Proativo: Garantindo Zero Downtime",
                excerpt: "Melhores práticas para prestação de suporte contínuo a software e sites de clientes."
              },
              {
                title: "DevOps e IA: O Futuro da Automação de Processos",
                excerpt: "Como combinar práticas DevOps com inteligência artificial para máxima eficiência."
              }
            ].map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-900 border-slate-700 hover:border-blue-500 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-white">{post.title}</CardTitle>
                    <CardDescription className="text-gray-300">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white">
                      Leia Mais <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Contato</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Estamos prontos para transformar suas ideias em realidade e impulsionar o sucesso de sua empresa.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Entre em Contato</CardTitle>
                  <CardDescription className="text-gray-300">
                    Preencha o formulário e entraremos em contato em breve.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input placeholder="Nome" className="bg-slate-700 border-slate-600 text-white" />
                    <Input placeholder="Email" type="email" className="bg-slate-700 border-slate-600 text-white" />
                  </div>
                  <Input placeholder="Telefone" className="bg-slate-700 border-slate-600 text-white" />
                  <Input placeholder="Assunto" className="bg-slate-700 border-slate-600 text-white" />
                  <Textarea 
                    placeholder="Mensagem" 
                    rows={4} 
                    className="bg-slate-700 border-slate-600 text-white" 
                  />
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Enviar Mensagem
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Informações de Contato</h3>
                <div className="space-y-4">
                  <div className="flex items-center text-gray-300">
                    <Phone className="w-5 h-5 mr-3 text-blue-400" />
                    <span>+55 (XX) XXXX-XXXX</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Mail className="w-5 h-5 mr-3 text-blue-400" />
                    <span>contato@suaempresa.com.br</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <MapPin className="w-5 h-5 mr-3 text-blue-400" />
                    <span>Rua Exemplo, 123, Bairro Inovação, Cidade Digital</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Por que nos escolher?</h3>
                <div className="space-y-3">
                  {[
                    "Expertise em IA, agentes inteligentes e automação",

                    "Suporte técnico completo para software e sites",
                    "Foco em resultados e redução contínua de custos"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center text-gray-300">
                      <CheckCircle className="w-4 h-4 mr-3 text-green-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <p>&copy; 2025 Inovação Digital. Todos os direitos reservados.</p>
            <p className="mt-2">Transformando ideias em soluções digitais inovadoras.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

