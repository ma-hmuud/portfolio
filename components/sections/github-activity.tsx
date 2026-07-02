import { GithubCalendar } from "./github-calendar";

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
    <section id="github" className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Recent{" "}
            <span className="bg-linear-to-r from-accent to-blue-500 bg-clip-text text-transparent">
              Activity
            </span>
          </h2>
          <p className="text-muted-foreground">
            My open source contributions over the last year
          </p>
        </div>

        <div className="glass-panel p-6 sm:p-10 rounded-none overflow-x-auto shadow-xl flex justify-center">
          {!data ? (
            <div className="text-center p-12 text-muted-foreground">
              <p className="font-bold text-lg mb-2">
                GitHub Integration Pending
              </p>
              <p>
                Please add{" "}
                <code className="text-accent bg-accent/10 px-2 py-1 rounded-none font-mono">
                  GITHUB_TOKEN
                </code>{" "}
                to your{" "}
                <code className="text-accent bg-accent/10 px-2 py-1 rounded-none font-mono">
                  .env.local
                </code>{" "}
                file to view the interactive contribution graph.
              </p>
            </div>
          ) : (
            <GithubCalendar calendar={data.contributionsCollection.contributionCalendar} />
          )}
        </div>
      </div>
    </section>
  );
}
