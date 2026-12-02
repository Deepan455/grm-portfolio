import ContactForm from '@/components/ContactForm';
import { SectionHeader, Container } from '@/components/ui/Section';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { brand } from '@/lib/brand';

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Pradip Pandey for custom software development, SaaS development, AI engineering, cloud infrastructure, or technical consulting.',
};

export default function ContactPage() {
  return (
    <div className="bg-background text-text-primary min-h-screen">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-surface border-b border-border overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-3xl" />
        </div>

        <Container size="lg">
          <div className="max-w-3xl text-center">
            <Badge variant="brand" size="md" className="mb-6 inline-block">
              Contact
            </Badge>
            <h1 className="text-display-lg font-extrabold text-text-primary tracking-tight mb-6">
              Let&apos;s Start a<br className="hidden lg:block" />
              Conversation
            </h1>
            <p className="text-body-lg text-text-secondary">
              Whether you have a specific project in mind, need technical guidance, or just want to explore what&apos;s possible &mdash; I&apos;d love to hear from you. I read every message personally.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 lg:py-24">
        <Container size="lg">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <Card variant="elevated" padding="xl">
                <CardContent>
                  <h2 className="text-heading-lg font-bold text-text-primary mb-2">Send a Message</h2>
                  <p className="text-body-md text-text-secondary mb-8">
                    Tell me about your project, timeline, and what you&apos;re looking for. I&apos;ll respond within 1-2 business days.
                  </p>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>

            {/* Info */}
            <div className="lg:col-span-5 lg:pt-4">
              <Card variant="outlined" padding="xl" className="h-full sticky top-24">
                <CardContent className="space-y-8">
                  <div>
                    <h3 className="text-heading-md font-bold text-text-primary mb-6">Get in Touch</h3>
                    <div className="space-y-6">
                      <a
                        href={`mailto:${brand.contact.email}`}
                        className="flex items-start gap-4 group p-4 rounded-xl bg-surface border border-border hover:border-brand-primary hover:bg-surface-elevated transition-colors"
                      >
                        <div className="w-12 h-12 rounded-xl bg-brand-primary-light dark:bg-brand-primary-light text-brand-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-text-primary">Email</h4>
                          <p className="text-text-secondary">{brand.contact.email}</p>
                        </div>
                      </a>

                      <a
                        href={`https://calendly.com/pradippandey`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 group p-4 rounded-xl bg-surface border border-border hover:border-brand-accent hover:bg-surface-elevated transition-colors"
                      >
                        <div className="w-12 h-12 rounded-xl bg-brand-accent-light text-brand-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-text-primary">Book a Call</h4>
                          <p className="text-text-secondary">30-min discovery call</p>
                        </div>
                      </a>

                      <div className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-border">
                        <div className="w-12 h-12 rounded-xl bg-brand-primary-light dark:bg-brand-primary-light text-brand-primary flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-text-primary">Location</h4>
                          <p className="text-text-secondary">{brand.contact.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-border">
                    <h3 className="text-heading-md font-bold text-text-primary mb-6">Connect</h3>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={brand.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface border border-border text-text-secondary hover:text-brand-primary hover:border-brand-primary transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                        LinkedIn
                      </a>
                      <a
                        href={brand.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface border border-border text-text-secondary hover:text-brand-primary hover:border-brand-primary transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        GitHub
                      </a>
                      <a
                        href={brand.contact.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface border border-border text-text-secondary hover:text-brand-primary hover:border-brand-primary transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                        </svg>
                        Twitter
                      </a>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-border">
                    <h3 className="text-heading-md font-bold text-text-primary mb-4">What to Expect</h3>
                    <ul className="space-y-3 text-body-sm text-text-secondary">
                      <li className="flex items-start gap-2">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        I read every message personally — no auto-responders
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Response within 1-2 business days
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Honest assessment — I&apos;ll tell you if I&apos;m not the right fit
                      </li>
                      <li className="flex items-start gap-2">
                        <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        No pressure, just a useful conversation
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-surface border-y border-border">
        <Container size="lg">
          <SectionHeader
            label="FAQ"
            title="Before you reach out"
            description="Answers to common questions about working together."
            aligned="center"
          />

          <div className="max-w-3xl mx-auto mt-12 space-y-4">
            {[
              { q: 'What information should I include in my message?', a: 'The more context the better: what you\'re building, who it\'s for, your timeline, budget range, and any technical constraints. A rough sketch or list of must-have features helps too.' },
              { q: 'Do you sign NDAs?', a: 'Yes, happy to sign a standard mutual NDA before discussing sensitive details. Just let me know in your initial message.' },
              { q: 'What\'s your availability?', a: 'I typically book 2-4 weeks out for new engagements. For urgent needs, mention it in your message and I\'ll see what I can do.' },
              { q: 'Do you work with agencies or other consultancies?', a: 'Yes, I partner with agencies on specialized work (AI integration, complex backend, architecture reviews). White-label arrangements are possible.' },
              { q: 'What if I just need advice, not implementation?', a: 'I offer technical consulting engagements — architecture reviews, technology selection, MVP planning, and build vs. buy analysis. These are typically 2-6 week fixed-price engagements.' },
            ].map((faq, i) => (
              <details key={i} className="group bg-background border border-border rounded-xl overflow-hidden">
                <summary className="p-6 flex items-center justify-between cursor-pointer list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2">
                  <h4 className="text-heading-sm font-bold text-text-primary pr-4">{faq.q}</h4>
                  <svg className="w-5 h-5 flex-shrink-0 text-text-muted group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 border-t border-border">
                  <p className="text-body-md text-text-secondary">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}