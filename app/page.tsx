import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Leaf, TreePine, Scissors, Sprout, Star, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function WannerLandscaping() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="bg-green-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Leaf className="h-8 w-8 text-green-300" />
              <div>
                <h1 className="text-2xl font-bold">Wanner Landscaping</h1>
                <p className="text-green-200 text-sm">Quality Lawn Care & Landscaping Services</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (801)-835-7215</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>wannerlawnservices@gmail.com</span>
              </div>
              <Button variant="secondary" size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                Free Estimate
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-green-700 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-start space-x-8 py-3">
            <Link href="#home" className="hover:text-green-200 transition-colors">
              Home
            </Link>
            <Link href="#services" className="hover:text-green-200 transition-colors">
              Services
            </Link>
            <Link href="#about" className="hover:text-green-200 transition-colors">
              About
            </Link>
            <Link href="#contact" className="hover:text-green-200 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-900 text-white py-20 overflow-hidden"
        >
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] opacity-10 bg-cover bg-center"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block bg-green-500/20 backdrop-blur-sm rounded-full px-4 py-2 text-green-200 text-sm font-medium">
                  ⭐ Utah's Premier Landscaping Service
                </div>
                <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                  Transform Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-yellow-300">
                    Outdoor Space
                  </span>
                </h2>
                <p className="text-xl text-green-100 max-w-lg leading-relaxed">
                  Professional landscaping and lawn care services for residential and commercial properties throughout
                  Utah. Quality work, reliable service, and free estimates.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-green-500 to-green-400 hover:from-green-400 hover:to-green-300 text-white px-8 py-4 text-lg font-semibold shadow-xl transform hover:scale-105 transition-all duration-200"
                  >
                    Get Free Estimate
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-green-800 px-8 py-4 text-lg font-semibold bg-white/10 backdrop-blur-sm transition-all duration-200"
                  >
                    View Our Work
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-yellow-400 rounded-2xl blur-lg opacity-30"></div>
                <Image
                  src="/placeholder.svg?height=500&width=600"
                  alt="Beautiful landscaped garden"
                  width={600}
                  height={500}
                  className="relative rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-block bg-green-100 rounded-full px-6 py-2 text-green-700 font-semibold mb-4">
                Our Services
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Complete Landscaping Solutions</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                From custom landscape design to complete outdoor transformations, we specialize in creating beautiful,
                functional outdoor spaces for both residential and commercial properties throughout Utah.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <TreePine className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-green-800 text-xl">Custom Landscape Design</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Complete landscape design and installation including hardscaping, plant selection, irrigation
                    systems, and outdoor living spaces.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-white font-bold text-2xl">🏗️</span>
                  </div>
                  <CardTitle className="text-blue-800 text-xl">Hardscaping & Patios</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Stone patios, retaining walls, walkways, fire pits, and outdoor kitchen installations to enhance
                    your outdoor living experience.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-purple-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Sprout className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-purple-800 text-xl">Garden & Plant Installation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Expert plant selection, garden bed creation, tree and shrub installation, and irrigation system
                    setup for thriving landscapes.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-orange-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Scissors className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-orange-800 text-xl">Landscape Maintenance</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Ongoing landscape care including pruning, lawn maintenance, seasonal cleanup, and property upkeep
                    services.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>

            {/* Service Areas */}
            <div className="mt-16 text-center">
              <h3 className="text-3xl font-bold text-gray-800 mb-8">
                Residential & Commercial Landscaping Specialists
              </h3>
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="text-center pb-4">
                    <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">🏠</span>
                    </div>
                    <CardTitle className="text-green-800 text-2xl">Residential Landscaping</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Complete yard transformations</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Custom garden design & installation</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Outdoor living spaces & patios</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Irrigation & landscape lighting</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="text-center pb-4">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">🏢</span>
                    </div>
                    <CardTitle className="text-blue-800 text-2xl">Commercial Landscaping</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700">Office complex landscaping</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700">Retail & hospitality properties</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700">HOA community landscapes</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                        <span className="text-gray-700">Maintenance contract programs</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Before/After Gallery Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-block bg-green-100 rounded-full px-6 py-2 text-green-700 font-semibold mb-4">
                Our Transformations
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">See The Difference We Make</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Witness the incredible transformations we've created across Utah. Drag the slider to see the dramatic
                before and after results of our landscaping work.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Before/After Slider 1 */}
              <div className="relative group">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-gray-200 h-80">
                  <div className="absolute inset-0 flex">
                    {/* Before Image */}
                    <div className="w-1/2 relative overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=400&width=600&text=BEFORE: Overgrown front yard with dead grass and weeds"
                        alt="Before landscaping - overgrown yard"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        BEFORE
                      </div>
                    </div>
                    {/* After Image */}
                    <div className="w-1/2 relative overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=400&width=600&text=AFTER: Beautiful modern landscaping with stone pathways and lush plants"
                        alt="After landscaping - beautiful modern design"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        AFTER
                      </div>
                    </div>
                  </div>
                  {/* Slider Line */}
                  <div className="absolute inset-y-0 left-1/2 w-1 bg-white shadow-lg transform -translate-x-1/2 z-10">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center cursor-grab">
                      <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Front Yard Transformation</h3>
                  <p className="text-gray-600">
                    Salt Lake City Residence • Complete landscape redesign with native plants and stone features
                  </p>
                </div>
              </div>

              {/* Before/After Slider 2 */}
              <div className="relative group">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-gray-200 h-80">
                  <div className="absolute inset-0 flex">
                    {/* Before Image */}
                    <div className="w-1/2 relative overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=400&width=600&text=BEFORE: Plain concrete backyard with no landscaping"
                        alt="Before landscaping - plain concrete yard"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        BEFORE
                      </div>
                    </div>
                    {/* After Image */}
                    <div className="w-1/2 relative overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=400&width=600&text=AFTER: Stunning backyard oasis with patio, fire pit, and garden beds"
                        alt="After landscaping - backyard oasis"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        AFTER
                      </div>
                    </div>
                  </div>
                  {/* Slider Line */}
                  <div className="absolute inset-y-0 left-1/2 w-1 bg-white shadow-lg transform -translate-x-1/2 z-10">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center cursor-grab">
                      <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Backyard Oasis Creation</h3>
                  <p className="text-gray-600">
                    Provo Residence • Custom patio, fire pit, and entertainment area with lush landscaping
                  </p>
                </div>
              </div>

              {/* Before/After Slider 3 */}
              <div className="relative group">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-gray-200 h-80">
                  <div className="absolute inset-0 flex">
                    {/* Before Image */}
                    <div className="w-1/2 relative overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=400&width=600&text=BEFORE: Dated commercial building entrance with minimal landscaping"
                        alt="Before landscaping - dated commercial entrance"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        BEFORE
                      </div>
                    </div>
                    {/* After Image */}
                    <div className="w-1/2 relative overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=400&width=600&text=AFTER: Modern professional commercial landscaping with structured plantings"
                        alt="After landscaping - modern commercial design"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        AFTER
                      </div>
                    </div>
                  </div>
                  {/* Slider Line */}
                  <div className="absolute inset-y-0 left-1/2 w-1 bg-white shadow-lg transform -translate-x-1/2 z-10">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center cursor-grab">
                      <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Commercial Entrance Upgrade</h3>
                  <p className="text-gray-600">
                    Ogden Office Complex • Professional landscaping to enhance curb appeal and property value
                  </p>
                </div>
              </div>

              {/* Before/After Slider 4 */}
              <div className="relative group">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-gray-200 h-80">
                  <div className="absolute inset-0 flex">
                    {/* Before Image */}
                    <div className="w-1/2 relative overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=400&width=600&text=BEFORE: Sloped yard with erosion problems and sparse vegetation"
                        alt="Before landscaping - sloped yard with erosion"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        BEFORE
                      </div>
                    </div>
                    {/* After Image */}
                    <div className="w-1/2 relative overflow-hidden">
                      <Image
                        src="/placeholder.svg?height=400&width=600&text=AFTER: Terraced garden with retaining walls and beautiful plantings"
                        alt="After landscaping - terraced garden solution"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        AFTER
                      </div>
                    </div>
                  </div>
                  {/* Slider Line */}
                  <div className="absolute inset-y-0 left-1/2 w-1 bg-white shadow-lg transform -translate-x-1/2 z-10">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center cursor-grab">
                      <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Slope Stabilization Project</h3>
                  <p className="text-gray-600">
                    Park City Home • Retaining walls and terraced gardens to solve erosion issues
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-16">
              <div className="bg-green-50 rounded-2xl p-8 max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready for Your Own Transformation?</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Every project starts with a vision. Let us help you transform your outdoor space into something
                  extraordinary.
                </p>
                <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 text-lg font-semibold shadow-lg">
                  Get Your Free Design Consultation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-block bg-green-100 rounded-full px-6 py-2 text-green-700 font-semibold mb-4">
                Customer Reviews
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">What Our Customers Say</h2>
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-2xl font-bold text-gray-800">5</span>
                <span className="text-gray-600">out of 5 on</span>
                <div className="bg-green-600 text-white px-3 py-1 rounded font-semibold"><a href="https://trustpilot.com/review/wannerlandscaping.com" target="_blank">Trustpilot</a></div>
              </div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Don't just take our word for it. Here's what our satisfied customers have to say about our landscaping
                services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed italic">
                    "Daniel and his team transformed our front yard completely. The design was exactly what we
                    envisioned and the quality of work exceeded our expectations. Highly recommend!"
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                      S
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">Sarah M.</div>
                      <div className="text-sm text-gray-500">Salt Lake City • Verified Customer</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonial 2 */}
              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed italic">
                    "Professional, reliable, and affordable. Wanner Landscaping has been maintaining our commercial
                    property for over a year now. Always on time and great communication."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                      M
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">Mike R.</div>
                      <div className="text-sm text-gray-500">Provo • Property Manager</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonial 3 */}
              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed italic">
                    "The free estimate was detailed and fair. The team was courteous and cleaned up perfectly after the
                    job. Our backyard looks amazing now!"
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                      J
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">Jennifer L.</div>
                      <div className="text-sm text-gray-500">Ogden • Homeowner</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonial 4 */}
              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed italic">
                    "Daniel's attention to detail is incredible. He suggested plants that would thrive in our specific
                    conditions and the results speak for themselves."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                      R
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">Robert K.</div>
                      <div className="text-sm text-gray-500">Park City • Verified Customer</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonial 5 */}
              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed italic">
                    "Fast response time, competitive pricing, and excellent work quality. We've used them for both
                    spring cleanup and ongoing maintenance."
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-teal-400 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                      L
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">Lisa T.</div>
                      <div className="text-sm text-gray-500">West Valley • Homeowner</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonial 6 */}
              <Card className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed italic">
                    "Local Utah business that truly cares about their community. Great work ethic and they stand behind
                    their work. Will definitely use again!"
                  </p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-red-400 to-red-600 rounded-full flex items-center justify-center text-white font-bold">
                      D
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">David H.</div>
                      <div className="text-sm text-gray-500">Murray • Business Owner</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-3 text-lg font-semibold shadow-lg">
                Read More Reviews
              </Button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-transparent"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-blue-400 rounded-2xl blur-lg opacity-20"></div>
                <Image
                  src="/placeholder.svg?height=500&width=600"
                  alt="Daniel Wanner working on landscape project"
                  width={600}
                  height={500}
                  className="relative rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">10+</div>
                    <div className="text-gray-600 text-sm">Years Experience</div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="inline-block bg-green-100 rounded-full px-6 py-2 text-green-700 font-semibold mb-4">
                  About Us
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">Meet Daniel Wanner</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Founded and operated by Daniel Wanner, Wanner Landscaping has been serving Utah communities with
                  quality landscaping and lawn care services. We take pride in transforming outdoor spaces and
                  maintaining beautiful properties throughout the state.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our commitment to quality workmanship, reliable service, and customer satisfaction has made us a
                  trusted choice for both residential homeowners and commercial property managers.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg">
                    <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
                    <div className="text-gray-700 font-semibold">Utah Local</div>
                  </div>
                  <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg">
                    <div className="text-4xl font-bold text-blue-600 mb-2">Free</div>
                    <div className="text-gray-700 font-semibold">Estimates</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 bg-yellow-50 rounded-2xl p-6 shadow-lg">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-gray-700 font-semibold">Quality Service Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-green-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Get Your Free Estimate</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Ready to transform your outdoor space? Contact us today for a free, no-obligation estimate. We serve all
                of Utah with professional landscaping and lawn care services.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-green-800">Request Free Estimate</CardTitle>
                  <CardDescription>Fill out the form below and we'll get back to you within 24 hours.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">First Name</label>
                      <Input placeholder="John" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Last Name</label>
                      <Input placeholder="Smith" className="mt-1" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <Input type="email" placeholder="john@example.com" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Phone</label>
                    <Input type="tel" placeholder="(801) 555-0123" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Property Type</label>
                    <select className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                      <option>Residential</option>
                      <option>Commercial</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Services Needed</label>
                    <Textarea
                      placeholder="Please describe your landscaping or lawn care needs..."
                      className="mt-1"
                      rows={4}
                    />
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3">
                    Request Free Estimate
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <div className="space-y-8">
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl text-green-800">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <Phone className="h-6 w-6 text-green-600" />
                      <div>
                        <div className="font-semibold">Phone</div>
                        <div className="text-gray-600">801-835-7215</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Mail className="h-6 w-6 text-green-600" />
                      <div>
                        <div className="font-semibold">Email</div>
                        <div className="text-gray-600">wannerlawnservices@gmail.com</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <MapPin className="h-6 w-6 text-green-600" />
                      <div>
                        <div className="font-semibold">Service Area</div>
                        <div className="text-gray-600">Only in Tooele, Utah</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-green-600 text-white shadow-lg">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-2xl font-bold mb-4">Why Choose Wanner Landscaping?</h3>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-300" />
                        <span>Free estimates on all projects</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-300" />
                        <span>Utah-based and locally owned</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-300" />
                        <span>Residential & commercial services</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-300" />
                        <span>Quality workmanship guaranteed</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-300" />
                        <span>Reliable and professional service</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-6 w-6 text-green-300" />
                <span className="text-xl font-bold">Wanner Landscaping</span>
              </div>
              <p className="text-green-200">
                Professional landscaping and lawn care services throughout Utah. Quality work, reliable service, and
                free estimates.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-green-200">
                <li>Custom Landscape Design</li>
                <li>Hardscaping & Patios</li>
                <li>Garden & Plant Installation</li>
                <li>Landscape Maintenance</li>
                <li>Commercial Landscaping</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-green-200">
                <div>Daniel Wanner, Owner</div>
                <div>Phone: +1 (801)-835-7215</div>
                <div>Email: wannerlawnservices@gmail.com</div>
                <div>Serving in Tooele, Utah</div>
              </div>
            </div>
          </div>
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-200">
            <p>&copy; {new Date().getFullYear()} Wanner Landscaping. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
