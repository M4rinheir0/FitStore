import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ShoppingCart, Star, Menu, X, Dumbbell, Heart, Search } from 'lucide-react'
import fitnessEquipment from './assets/fitness-equipment.jpg'
import homeWorkout from './assets/home-workout.png'
import gymEquipment from './assets/gym-equipment.jpg'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cart, setCart] = useState([])

  const products = [
    {
      id: 1,
      name: "Kit Completo de Musculação",
      price: 299.99,
      originalPrice: 399.99,
      image: fitnessEquipment,
      rating: 4.8,
      reviews: 156,
      category: "Musculação",
      description: "Kit completo com halteres, barras e acessórios para treino em casa"
    },
    {
      id: 2,
      name: "Equipamentos para Casa",
      price: 199.99,
      originalPrice: 249.99,
      image: homeWorkout,
      rating: 4.6,
      reviews: 89,
      category: "Casa",
      description: "Conjunto de equipamentos compactos para treino domiciliar"
    },
    {
      id: 3,
      name: "Acessórios de Academia",
      price: 149.99,
      originalPrice: 199.99,
      image: gymEquipment,
      rating: 4.7,
      reviews: 234,
      category: "Acessórios",
      description: "Diversos acessórios profissionais para seu treino"
    },
    {
      id: 4,
      name: "Bandas de Resistência Premium",
      price: 79.99,
      originalPrice: 99.99,
      image: homeWorkout,
      rating: 4.9,
      reviews: 312,
      category: "Resistência",
      description: "Set completo de bandas elásticas com diferentes resistências"
    },
    {
      id: 5,
      name: "Kettlebell Ajustável",
      price: 189.99,
      originalPrice: 229.99,
      image: fitnessEquipment,
      rating: 4.5,
      reviews: 78,
      category: "Peso Livre",
      description: "Kettlebell com peso ajustável de 5kg a 20kg"
    },
    {
      id: 6,
      name: "Tapete de Yoga Premium",
      price: 59.99,
      originalPrice: 79.99,
      image: gymEquipment,
      rating: 4.8,
      reviews: 445,
      category: "Yoga",
      description: "Tapete antiderrapante com 6mm de espessura"
    }
  ]

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const categories = ["Todos", "Musculação", "Casa", "Acessórios", "Resistência", "Peso Livre", "Yoga"]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Dumbbell className="h-8 w-8 text-blue-600 mr-2" />
              <h1 className="text-2xl font-bold text-gray-900">FitStore</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Início</a>
              <a href="#produtos" className="text-gray-700 hover:text-blue-600 transition-colors">Produtos</a>
              <a href="#categorias" className="text-gray-700 hover:text-blue-600 transition-colors">Categorias</a>
              <a href="#contato" className="text-gray-700 hover:text-blue-600 transition-colors">Contato</a>
            </nav>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="h-4 w-4" />
                {cart.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {cart.length}
                  </Badge>
                )}
              </Button>
              
              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Início</a>
              <a href="#produtos" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Produtos</a>
              <a href="#categorias" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Categorias</a>
              <a href="#contato" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Contato</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Transforme Seu Corpo
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Equipamentos de fitness de alta qualidade com entrega rápida
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Ver Produtos
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Ofertas Especiais
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categorias" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12">Categorias</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "Todos" ? "default" : "outline"}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="produtos" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12">Produtos em Destaque</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-2 left-2 bg-red-500">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </Badge>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                      <CardDescription>{product.category}</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      {product.rating} ({product.reviews} avaliações)
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-blue-600">
                      R$ {product.price.toFixed(2)}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      R$ {product.originalPrice.toFixed(2)}
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    className="w-full"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Adicionar ao Carrinho
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Entrega Rápida</h4>
              <p className="text-gray-600">Receba seus produtos em até 7 dias úteis</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Qualidade Garantida</h4>
              <p className="text-gray-600">Produtos testados e aprovados por especialistas</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Suporte 24/7</h4>
              <p className="text-gray-600">Atendimento especializado sempre disponível</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Dumbbell className="h-8 w-8 text-blue-400 mr-2" />
                <h5 className="text-xl font-bold">FitStore</h5>
              </div>
              <p className="text-gray-400">
                Sua loja online de equipamentos fitness com os melhores preços e qualidade.
              </p>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Produtos</h6>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Musculação</a></li>
                <li><a href="#" className="hover:text-white">Cardio</a></li>
                <li><a href="#" className="hover:text-white">Acessórios</a></li>
                <li><a href="#" className="hover:text-white">Suplementos</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Suporte</h6>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">FAQ</a></li>
                <li><a href="#" className="hover:text-white">Contato</a></li>
                <li><a href="#" className="hover:text-white">Trocas e Devoluções</a></li>
                <li><a href="#" className="hover:text-white">Rastreamento</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Contato</h6>
              <ul className="space-y-2 text-gray-400">
                <li>Email: contato@fitstore.com</li>
                <li>WhatsApp: (11) 99999-9999</li>
                <li>Seg-Sex: 8h às 18h</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 FitStore. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

