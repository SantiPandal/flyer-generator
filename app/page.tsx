import { TemplateGallery } from "@/components/template-gallery"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-sans font-bold text-primary mb-6 text-balance">
            Create Professional Padel Tournament Flyers
          </h1>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <TemplateGallery />
        </div>
      </section>
    </main>
  )
}
