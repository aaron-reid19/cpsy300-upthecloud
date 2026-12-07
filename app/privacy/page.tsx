import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 space-y-8 bg-white p-6 text-black">
      <header className="space-y-3">
        <Link className="text-sm underline" href="/">← Dashboard</Link>
        <h1 className="text-3xl font-bold">Privacy notice</h1>
        <p className="text-zinc-600">
          This notice explains how Up in the Clouds handles information in the CPSY 300 Phase 3 recipe app.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Who we are and which laws apply</h2>
        <p>
          The app is operated by the Up in the Clouds team: Aaron Reid, Amal Musse, Ryan Burns, and Gregory Shultz.
        </p>
        <p>
          Alberta&apos;s Personal Information Protection Act (PIPA) applies if the team operates as a small business in Alberta.
          The federal Personal Information Protection and Electronic Documents Act (PIPEDA) applies when information crosses
          provincial or national borders.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">What we collect and why</h2>
        <div className="overflow-x-auto rounded-lg border border-zinc-200">
          <table className="w-full min-w-[42rem] text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Information</th>
                <th scope="col" className="px-4 py-3 font-semibold">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              <tr>
                <th scope="row" className="px-4 py-3 font-medium">GitHub name</th>
                <td className="px-4 py-3">To identify the reviewer, associate the review with the signed-in account, and show the reviewer&apos;s name on the public dashboard.</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium">Rating</th>
                <td className="px-4 py-3">To record the reviewer&apos;s assessment of a recipe and display that assessment publicly on the dashboard.</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium">Comment</th>
                <td className="px-4 py-3">To capture the reviewer&apos;s written feedback, display it publicly on the dashboard, and analyze it for sentiment and key phrases.</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium">Recipe</th>
                <td className="px-4 py-3">To connect the rating and comment to the recipe being reviewed and show which recipe received the review.</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium">Submission time</th>
                <td className="px-4 py-3">To record when the review was submitted, support processing and ordering, and help investigate issues.</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium">Sentiment and key phrases</th>
                <td className="px-4 py-3">To summarize the comment for recipe insights and display the resulting analysis publicly on the dashboard.</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium">GitHub sign-in cookie</th>
                <td className="px-4 py-3">To maintain the sign-in session and recognize the authenticated reviewer while they use the app.</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium">GitHub name in Application Insights logs</th>
                <td className="px-4 py-3">To monitor the app, diagnose errors, protect its operation, and audit review processing.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Public display and service providers</h2>
        <p>
          The dashboard displays the reviewer&apos;s name, rating, comment, sentiment, and key phrases publicly. Reviews are
          sent to Microsoft Azure AI Language for sentiment and key-phrase analysis. The app uses the West US Azure region.
        </p>
        <p>
          GitHub, a US company, handles sign-in. Because GitHub and the Azure resources are outside Canada, data may leave
          Canada when the app uses these services.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Retention</h2>
        <p>
          Reviews are kept until the project is torn down. Application Insights logs containing the GitHub name are retained
          for 30 days.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Security</h2>
        <p>
          The GitHub client secret is stored in the container app&apos;s secret storage. Azure AI is accessed using managed
          identity instead of an API key. These controls are intended to keep credentials out of the app&apos;s source code and
          deployment configuration.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">If review data were leaked</h2>
        <p>
          The team would contain the incident, secure affected accounts and services, preserve and review relevant logs,
          determine what information was exposed, and fix the cause. We would contact affected users and the appropriate
          privacy or regulatory authorities when required, document the incident, and take steps to prevent a recurrence.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Access, correction, or deletion</h2>
        <p>
          You can request access to, correction of, or deletion of your review information by contacting the privacy contact:
        </p>
        <address className="not-italic">
          <div>Aaron Reid</div>
          <a className="underline" href="mailto:aaron.reid@edu.sait.ca">aaron.reid@edu.sait.ca</a>
        </address>
      </section>
    </main>
  );
}
