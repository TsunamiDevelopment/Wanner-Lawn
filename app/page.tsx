import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Leaf, TreePine, Scissors, Sprout, Star, CheckCircle, Fence } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { BeforeAfterSlider } from "@/components/before-after-slider"

const transformations = [
  {
    beforeSrc: "/images/before-1.JPEG",
    afterSrc: "/images/after-1.JPEG",
    beforeAlt: "Before landscaping - overgrown front yard with dead grass",
    afterAlt: "After landscaping - lush lawn with stone pathway",
    title: "Front Yard Transformation",
    description: "• Complete landscape redesign with fresh sod and stone.",
  },
  {
    beforeSrc: "/images/before-2.png",
    afterSrc: "/images/after-2.png",
    beforeAlt: "Before landscaping - plain concrete backyard",
    afterAlt: "After landscaping - backyard oasis with patio and fire pit",
    title: "Backyard Remodeling",
    description: "• Laid fresh sod, added curbing, and installed a irrigation system for a green backyard.",
  },
  {
    beforeSrc: "/images/before-3.png",
    afterSrc: "/images/after-3.png",
    beforeAlt: "Before landscaping - dated commercial entrance",
    afterAlt: "After landscaping - modern commercial design",
    title: "Parking Pad Renovation",
    description: "• Leveled the area, added pea gravel for an RV parking area.",
  },
  {
    beforeSrc: "/images/before-4.png",
    afterSrc: "/images/after-4.png",
    beforeAlt: "Before landscaping - sloped yard with erosion",
    afterAlt: "After landscaping - terraced garden with retaining walls",
    title: "New Landscape & Fencing Installation",
    description: "• Installed fencing, fresh sod, new plants and trees, decorative curbing, and a custom walkway.",
  },
]

export default function WannerLawnCare() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="bg-green-800 text-white shadow-lg">
  <div className="container mx-auto px-4 py-4">
    <div className="flex flex-col md:flex-row justify-between items-center">
      <div className="flex items-center space-x-2 mb-4 md:mb-0">
        <Leaf className="h-8 w-8 text-green-300 animate-float" />
        <div>
          <h1 className="text-2xl font-bold">Wanner Lawn Care Services</h1>
          <p className="text-green-200 text-sm">
            Lawn Care, Landscaping &amp; Fencing
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <Phone className="h-4 w-4" />
          <a
            href="tel:+18018357215"
            className="hover:text-green-300 transition-colors"
          >
            +1 (801)-835-7215
          </a>
        </div>

        <div className="flex items-center space-x-2">
          <Mail className="h-4 w-4" />
          <a
            href="mailto:wannerlawnservices@gmail.com"
            className="hover:text-green-300 transition-colors"
          >
            wannerlawnservices@gmail.com
          </a>
        </div>

        <Link href="#contact">
  <Button
    variant="secondary"
    size="sm"
    className="bg-green-600 hover:bg-green-700 text-white"
  >
    Free Estimate
  </Button>
</Link>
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
          className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-900 animate-gradient text-white py-20 overflow-hidden"
        >
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-green-500/25 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm font-medium ring-1 ring-green-300/40 animate-glow-bright">
                  <Star className="h-4 w-4 fill-yellow-300 text-yellow-300 animate-soft-pulse" />
                  Tooele County&apos;s Lawn Care &amp; Landscaping Service
                </div>
                <h2 className="text-4xl md:text-6xl font-bold leading-tight text-balance">
                  Let us change your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-yellow-300">
                    Outdoor Space
                  </span>
                </h2>
                <p className="text-xl text-green-100 max-w-lg leading-relaxed">
                  Professional landscaping and lawn care services for residential 
                  and commercial properties throughout Tooele County. We take pride in 
                  quality work, dependable service, and helping keep your outdoor 
                  spaces looking their best. <br></br><strong>Free estimates available.</strong>
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="shimmer bg-gradient-to-r from-green-500 to-green-400 hover:from-green-400 hover:to-green-300 text-white px-8 py-4 text-lg font-semibold shadow-xl transform hover:scale-105 transition-all duration-200"
                  >
                    <a href="#contact">
                      Get Free Estimate
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-green-800 px-8 py-4 text-lg font-semibold bg-white/10 backdrop-blur-sm transition-all duration-200"
                  >
                    <a href="#gallery">
                    View Our Work
                    </a>
                  </Button>
                </div>
              </div>
              <div className="relative animate-float">
  <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-green-400 to-yellow-400 blur-2xl opacity-20 animate-glow"></div>

  <div className="relative z-10">
    <Image
  src="/images/hero-yard.webp"
  alt="Beautifully landscaped residential front yard"
  width={600}
  height={500}
  sizes="(max-width: 1024px) 100vw, 600px"
  className="rounded-2xl shadow-2xl object-cover w-full h-[400px] lg:h-[500px]"
  priority
/>
  </div>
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
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-balance">
                Everything for Your Outdoor Space
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                From small updates to bigger projects, we're here to help bring your 
                outdoor ideas to life and keep your property looking its best.
                We make functional outdoor spaces for both residential and commercial properties.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <Card className="group text-center hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:animate-soft-pulse">
                    <TreePine className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-green-800 text-xl">Custom Landscape Design</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Complete landscape design and installation including hardscaping, plant selection, 
                    and irrigation systems.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group text-center hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:animate-soft-pulse">
                    <Fence className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-green-800 text-xl">Fencing &amp; Gates</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Installation of vinyl fencing to provide privacy, security, 
                    and a clean look for your property.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group text-center hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:animate-soft-pulse">
                    <TreePine className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-green-800 text-xl">Hardscaping</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Retaining walls, walkways, and fire pits designed to add beauty, 
                    functionality, and enjoyment to your outdoor space.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group text-center hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:animate-soft-pulse">
                    <Sprout className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-green-800 text-xl">Garden &amp; Plant Installation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Plant installation, garden beds, trees, shrubs, and irrigation 
                    system setup for healthy, beautiful landscapes.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group text-center hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:animate-soft-pulse">
                    <Scissors className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-green-800 text-xl">Landscape Maintenance</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Yard cleanups, junk removal, pruning, and seasonal cleanup to keep your outdoor space neat and tidy.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="group text-center hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 border-0 shadow-lg">
                <CardHeader className="pb-4">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:animate-soft-pulse">
                    <Leaf className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-green-800 text-xl">Sod &amp; Lawn Installation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    Sod installation, grass seeding, and lawn improvements for a fresh, green, and healthy yard.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>

            {/* Service Areas */}
            <div className="mt-16 text-center">
              <h3 className="text-3xl font-bold text-gray-800 mb-8">
                Residential &amp; Commercial Landscaping
              </h3>
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="text-center pb-4">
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
                        <span className="text-gray-700">Custom garden design &amp; installation</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Fencing, gates &amp; outdoor living spaces</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Irrigation &amp; landscape lighting</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-green-800 text-2xl">Commercial Landscaping</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Office complex landscaping</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Retail &amp; hospitality properties</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">HOA community landscapes</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Maintenance contract</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Before/After Gallery Section */}
        <section id="gallery" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-block bg-green-100 rounded-full px-6 py-2 text-green-700 font-semibold mb-4">
                Our Transformations
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-balance">
                See The Difference We Make
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Have a look at the projects we have created for our Tooele County customers.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {transformations.map((item) => (
                <BeforeAfterSlider key={item.title} {...item} />
              ))}
            </div>

            <div className="text-center mt-16">
              <div className="bg-green-50 rounded-2xl p-8 max-w-4xl mx-auto">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready for Your Outdoor Change?</h3>
                <p className="text-lg text-gray-600 mb-6">
                  Let's bring your outdoor ideas to life and create a space you'll enjoy for years to come!
                </p>
                <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 text-lg font-semibold shadow-lg">
                  <a href="#contact">
                  Get Your Free Estimate
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-gradient-to-br from-green-50 to-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-block bg-green-100 rounded-full px-6 py-2 text-green-700 font-semibold mb-4">
                Customer Reviews
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">What Our Customers Say</h2>
              <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-2xl font-bold text-gray-800">5</span>
                <span className="text-gray-600">out of 5 on</span>
                <div className="bg-green-600 text-white px-3 py-1 rounded font-semibold"><a href="https://www.trustpilot.com/review/wannerlandscaping.com" target="_blank" rel="noopener noreferrer">Trustpilot</a></div>
              </div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Don&apos;t just take our word for it. Here&apos;s what our satisfied customers have to say about ourselves!
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  quote:
                    "Wanner Lawn Care, if you need any landscaping job done i would 100% recommend them. Love there attention to detail and the passion for there work. Great customer service and beautiful work will hire again for my next project!",
                  initial: "K",
                  name: "Kelvin E.",
                  location: "Tooele County • Verified Customer",
                },
                {
                  quote:
                    "I recently hired Wanner Lawn Services, and I couldn't be happier with the results. They cleaned up my park strip, placed weed barrier, installed mow curb, and added rock mulch. They also installed trees and plants with drip lines. The quality of their work was outstanding, and the final product looks fantastic.",
                  initial: "M",
                  name: "Michael G.",
                  location: "Tooele County • Verified Customer",
                },
                {
                  quote:
                    "Daniel did such an amazing job on our backyard. We had nothing but tumbleweeds, rocks and dirt, but Daniel turned it into a beautiful space. He completely landscaped our backyard with a flower bed, irrigation, grass and a walking path. I would 100% recommend Wanner lawn services. He was on time came in on budget and finished the project as he stated. We are very happy.",
                  initial: "J",
                  name: "Joseph S.",
                  location: "Tooele County • Verified Customer",
                }
              ].map((t) => (
                <Card
                  key={t.name}
                  className="bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border-0"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                        {t.initial}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800">{t.name}</div>
                        <div className="text-sm text-gray-500">{t.location}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-3 text-lg font-semibold shadow-lg">
                <a href="https://www.trustpilot.com/review/wannerlandscaping.com" target="_blank" rel="noopener noreferrer">
                  Read More Reviews
                </a>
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
                <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-yellow-400 rounded-2xl blur-2xl animate-glow"></div>
                <Image
                  src="/images/daniel-wanner.png"
                  alt="Daniel Wanner, founder of Wanner Lawn Care Services"
                  style={{ objectPosition: "center top" }}
                  width={600}
                  height={500}
                  className="relative rounded-2xl shadow-2xl object-cover w-full h-[400px] lg:h-[500px]"
                />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100 animate-float">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">6+</div>
                    <div className="text-gray-600 text-sm">Years Experience</div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="inline-block bg-green-100 rounded-full px-6 py-2 text-green-700 font-semibold mb-4">
                  About WLS
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">Meet Daniel Wanner</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Hi, I'm Daniel Wanner. I'm a dad who enjoys being outside. When I'm not working, you'll usually find me camping, fishing, out on the boat, or riding dirt bikes with my family and friends.
                  I've always believed in working hard and doing things the right way. I started Wanner Lawn Care Services because I enjoy working with my hands and helping people take care of their homes. I take honor in what I do, and I'm thankful I get to make a living doing work I enjoy while supporting my family.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg">
                    <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
                    <div className="text-gray-700 font-semibold">Utah Local</div>
                  </div>
                  <div className="text-center bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg">
                    <div className="text-4xl font-bold text-green-600 mb-2">Free</div>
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
                Ready to get started on your next outdoor project? 
                Contact WLS for a free estimate. Here in Tooele and 
                surrounding areas with landscaping, fencing, and 
                cleanup services.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
<Card className="shadow-lg">
  <CardHeader>
    <CardTitle className="text-2xl text-green-800">
      Request Free Estimate
    </CardTitle>
    <CardDescription>
      Fill out the form below and we'll get back to you within 24 hours.
    </CardDescription>
  </CardHeader>

  <CardContent className="relative">
    {/* Disabled Overlay */}
    <div className="absolute inset-0 z-20 flex items-center justify-center rounded-lg bg-white/30 backdrop-blur-[1px]">
      <div className="rounded-lg border border-gray-300 bg-white/90 px-6 py-4 shadow-lg text-center max-w-sm">
        <h3 className="text-lg font-semibold text-gray-800">
          Form Temporarily Disabled
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          <strong>
            This form is temporarily unavailable while we make improvements. Please use one of the contact methods listed on this page.
          </strong>
        </p>
      </div>
    </div>

    {/* Disabled Form */}
    <div className="space-y-4 opacity-80 pointer-events-none select-none">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700">
            First Name
          </label>
          <Input placeholder="John" className="mt-1" />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">
            Last Name
          </label>
          <Input placeholder="Smith" className="mt-1" />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Email
        </label>
        <Input
          type="email"
          placeholder="john@example.com"
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Phone
        </label>
        <Input
          type="tel"
          placeholder="(801) 555-0123"
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Property Type
        </label>
        <select className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md">
          <option>Residential</option>
          <option>Commercial</option>
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700">
          Services Needed
        </label>
        <Textarea
          placeholder="Please describe your lawn care, landscaping, or fencing needs..."
          className="mt-1"
          rows={4}
        />
      </div>

      <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3">
        Request Free Estimate
      </Button>
    </div>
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
                        <div className="text-gray-600">+1 (801) 835-7215</div>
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
                        <div className="text-gray-600">Tooele County</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-green-600 text-white shadow-lg animate-glow-ring">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-2xl font-bold mb-4">Why Choose WLS?</h3>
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
                        <span>Lawn care, landscaping &amp; fencing</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-300" />
                        <span>Quality work guaranteed</span>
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
                <span className="text-xl font-bold">Wanner Lawn Care Services</span>
              </div>
              <p className="text-green-200">
                Lawn care, landscaping, and fencing services in Tooele County. Quality work, reliable
                service, <br></br>and free estimates.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-green-200">
                <li>Custom Landscape Design</li>
                <li>Fencing &amp; Gates</li>
                <li>Hardscaping</li>
                <li>Garden &amp; Plant Installation</li>
                <li>Landscaping Maintenance</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-green-200">
                <div>Daniel Wanner, Owner</div>
                <div>Phone: +1 (801) 835-7215</div>
                <div>Email: wannerlawnservices@gmail.com</div>
              </div>
            </div>
          </div>
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-200">
            <p>&copy; {new Date().getFullYear()} Wanner Lawn Care Services. All rights reserved. <br />Made with ❤️ from <a href="https://tsunamidev.org" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:underline">
              Tsunami Development
            </a>.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
