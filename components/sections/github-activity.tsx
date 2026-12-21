import { Github, ArrowUpRight } from "lucide-react";
import { GithubCalendar } from "./github-calendar";
import { Button } from "@/components/ui/button";

const USER_CONTRIBUTION_QUERY = `
  query($userName:String!) {
    user(login: $userName){
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            firstDay
            contributionDays {
              date
              contributionCount
              color
              weekday
            }
          }
        }
      }
    }
  }
`;

async function getContributions(userName: string) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `bearer ${token}`,
      },
      body: JSON.stringify({
        query: USER_CONTRIBUTION_QUERY,
        variables: { userName },
      }),
      next: { revalidate: 3600 },
    });
    const json = await res.json();
    return json?.data?.user;
  } catch (e) {
    console.error("Error fetching GitHub contributions:", e);
    return null;
  }
}

export async function GithubActivity() {
  const data = await getContributions("ma-hmuud");

  return (
    <section id="github" className="py-10 md:py-14">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent mb-1">
              GitHub
            </h2>
            <p className="text-xl sm:text-2xl font-bold tracking-tight">
              Contributions
            </p>
          </div>
          <a
            href="https://github.com/ma-hmuud"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
          >
            @ma-hmuud
            <ArrowUpRight className="ml-1 w-3.5 h-3.5" />
          </a>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 sm:p-8 overflow-x-auto flex justify-center">
          {!data?.contributionsCollection?.contributionCalendar ? (
            <div className="text-center py-6 px-4 max-w-md">
              <p className="text-sm text-muted-foreground mb-4">
                View repositories and recent commit activity on GitHub.
              </p>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-md border-border bg-background hover:bg-muted text-xs"
              >
                <a
                  href="https://github.com/ma-hmuud"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-3.5 w-3.5" />
                  github.com/ma-hmuud
                </a>
              </Button>
            </div>
          ) : (
            <GithubCalendar
              calendar={data.contributionsCollection.contributionCalendar}
            />
          )}
        </div>
      </div>
    </section>
  );
}
