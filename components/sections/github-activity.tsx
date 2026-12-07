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
    <section
      id="github"
      className="py-20 relative bg-background border-b border-border/60"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center rounded-full border border-foam/30 bg-foam/10 px-3.5 py-1 mb-4 text-xs font-medium text-foam">
            Open Source
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight uppercase">
            GitHub Activity
          </h2>
        </div>

        <div className="bento-card rounded-2xl p-6 sm:p-10 overflow-x-auto flex justify-center">
          {!data?.contributionsCollection?.contributionCalendar ? (
            <div className="text-center py-8 px-4 max-w-md">
              <p className="text-sm text-muted-foreground mb-5">
                Explore repositories, full-stack monorepos, and daily commits on
                GitHub.
              </p>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-border bg-background hover:bg-muted text-xs font-semibold"
              >
                <a
                  href="https://github.com/ma-hmuud"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-4 w-4" />
                  github.com/ma-hmuud
                  <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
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
