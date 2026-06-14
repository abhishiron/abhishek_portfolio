import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";
import { Trophy } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export function AchievementsSection() {
  if (!DATA.achievements || DATA.achievements.length === 0) return null;

  return (
    <section id="achievements">
      <div className="flex min-h-0 flex-col gap-y-3">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <h2 className="text-xl font-bold">Achievements</h2>
        </BlurFade>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DATA.achievements.map((achievement, id) => (
            <BlurFade key={achievement.title} delay={BLUR_FADE_DELAY * 12 + id * 0.05}>
              <Card className="flex h-full flex-col p-2">
                <CardHeader className="flex flex-row items-start gap-3 space-y-0 pb-2">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    <Trophy className="size-4" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-sm font-semibold leading-tight">
                      {achievement.title}
                    </h3>
                    <time className="text-xs text-muted-foreground">
                      {achievement.dates}
                    </time>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-xs text-muted-foreground">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
