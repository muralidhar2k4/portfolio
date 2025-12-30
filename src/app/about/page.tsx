/* eslint-disable */

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BlurImage } from "@/components/blur-image"
import { generateMetadata } from '@/lib/seo';

const title = 'About Me';
export const metadata = generateMetadata(title);
export default function AboutPage() {
  return (
    <div className="py-16 space-y-16">
      <section className="space-y-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold">About Me</h1>
          <p className="text-xl text-muted-foreground">
            Full Stack Web Developer specializing in React, Next.js, and TypeScript.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
          <div className="md:col-span-2 space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">Hi there! I'm Muralidhar Reddy Aasireddy</h2>
              <p className="text-lg leading-relaxed">
                Hardworking and adaptable developer with a solid foundation in web technologies and programming. Quick to learn new tools, comfortable taking on challenges, and able to work well in fast-paced environments.
              </p>
              <p className="leading-relaxed">
                I specialize in building modern, responsive web applications using React, Next.js, TypeScript, and Node.js. Focused on improving every day and delivering clean, reliable work while growing as a developer.
              </p>
              <p className="leading-relaxed">
                Currently working as a Junior Developer at NextPage Technologies Pvt. Ltd., where I develop and maintain scalable web applications, implement REST APIs, and work with PostgreSQL databases.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button asChild>
                <Link href="/contact">Get In Touch</Link>
              </Button>
              <Button asChild variant="outline">
                <a
                  href="/Murali_Resume.pdf"
                  download="Muralidhar_Reddy_Aasireddy_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume
                </a>
              </Button>
            </div>
          </div>

          <div className="md:col-span-1 flex justify-center">
            <div className="aspect-square w-full max-w-xs relative bg-primary rounded-xl overflow-hidden flex items-center justify-center text-primary-foreground text-9xl font-bold border-4 border-primary/20">
              AM
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center">Professional Experience</h2>
        <div className="max-w-3xl mx-auto">
          <div className="space-y-12">
            {[
              {
                role: "Junior Developer",
                company: "NextPage Technologies Pvt. Ltd.",
                period: "Feb 2024 – Present",
                location: "Hyderabad",
                description: "Developed and maintained scalable web applications using Next.js, React, Express.js, and SQL, ensuring robust front-end and back-end integration. Collaborated with cross-functional teams to optimize performance, enhance security, and deploy scalable features.",
                achievements: [
                  "Implemented REST APIs and improved loading times through optimized queries and code refactoring.",
                  "Integrated Socket.io for real-time updates in analytics and monitoring modules.",
                  "Leveraged Cursor IDE and AI-assisted tools to accelerate debugging, documentation, and refactoring.",
                  "Worked in an Agile startup environment, delivering features under tight timelines and ensuring code quality with peer reviews."
                ],
              },
            ].map((job, index) => (
              <Card key={index} className="relative pl-6 border-l-4 border-primary">
                <CardHeader>
                  <CardTitle>{job.role}</CardTitle>
                  <CardDescription className="flex justify-between text-base">
                    <span>{job.company} • {job.location}</span>
                    <span>{job.period}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>{job.description}</p>
                  <div>
                    <h4 className="font-semibold mb-2">Key Achievements:</h4>
                    <ul className="list-disc pl-5 space-y-1">
                      {job.achievements.map((achievement, i) => (
                        <li key={i} className="text-muted-foreground">{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center">Education & Certifications</h2>
        <Card className="max-w-3xl mx-auto border-l-4 border-primary pl-6">
          <CardHeader>
            <CardTitle>Bachelor of Science – Computer Science</CardTitle>
            <CardDescription className="flex justify-between text-base">
              <span>Osmania University</span>
              <span>2018 – 2021</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              CGPA: 7.9 | Focused on computer science fundamentals, programming, and software development.
            </p>
          </CardContent>
        </Card>
        <Card className="max-w-3xl mx-auto border-l-4 border-primary pl-6">
          <CardHeader>
            <CardTitle>Intermediate</CardTitle>
            <CardDescription className="flex justify-between text-base">
              <span>Sri Gayathri Junior College</span>
              <span>2016 – 2018</span>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>
              Percentage: 75% | Strong foundation in mathematics and science.
            </p>
          </CardContent>
        </Card>

        <Card className="max-w-3xl mx-auto border-l-4 border-primary pl-6">
          <CardHeader>
            <CardTitle>Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-1">
              <li>Java Programming – Great Learning</li>
              <li>Problem Solving – HackerRank</li>
              <li>MySQL – Great Learning</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="text-center space-y-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold">Let's Work Together</h2>
        <p className="text-lg text-muted-foreground">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>
        <Button asChild size="lg">
          <Link href="/contact">Contact Me</Link>
        </Button>
      </section>
    </div>
  );
}