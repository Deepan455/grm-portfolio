'use client';

import { Section, SectionHeader } from '@/components/ui/Section';
import { Badge } from '@/components/ui/Badge';
import { skillCategories, expertSkills } from '@/lib/data/skills';

export function TechStack() {
  return (
    <Section size="xl" background="surface" aria-labelledby="expertise-heading">
      <SectionHeader
        label="Expertise"
        title="Capabilities that drive business results"
        description="Not a laundry list of tools — these are the commercial capabilities I&apos;ve used to build six-figure product businesses, grow audiences to 25K+, and advise brands and investors in the creator economy."
        aligned="center"
      />

      <div className="space-y-12">
        {skillCategories.map((category) => (
          <div key={category.category} className="group">
            <div className="flex items-center justify-between mb-6">
              <div>
                <Badge variant="brand" size="sm">{category.category}</Badge>
                <h3 className="text-heading-md font-bold text-text-primary mt-2">{category.description}</h3>
              </div>
              <span className="text-body-sm text-text-muted">
                {category.skills.length} capabilities
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Badge
                  key={skill.name}
                  variant={skill.level === 'Expert' ? 'brand' : skill.level === 'Advanced' ? 'default' : 'subtle'}
                  size="sm"
                  className="group-hover:scale-105 transition-transform"
                >
                  {skill.name}
                  {skill.level === 'Expert' && (
                    <span className="ml-1.5 text-xs opacity-70">★</span>
                  )}
                </Badge>
              ))}
            </div>
          </div>
        ))}

        {/* Highlight expert skills */}
        <div className="pt-8 border-t border-border">
          <h4 className="text-heading-sm font-bold text-text-primary mb-4 text-center">
            Deepest expertise — production-proven
          </h4>
          <div className="flex flex-wrap justify-center gap-2">
            {expertSkills.map((skill) => (
              <Badge key={skill.name} variant="brand" size="md" className="font-medium">
                {skill.name}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}