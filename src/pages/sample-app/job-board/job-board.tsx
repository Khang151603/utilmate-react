
import { useEffect, useState } from 'react'

const JOB_STORIES_URL = 'https://hacker-news.firebaseio.com/v0/jobstories.json'
const JOB_URL = 'https://hacker-news.firebaseio.com/v0/item'
const JOBS_PER_PAGE = 6

type Job = {
    id: number
    by: string
    time: number
    title: string
}

export default function JobBoard() {
    const [idJobs, setIdJobs] = useState<number[]>([])
    const [jobsDetails, setJobsDetails] = useState<Job[]>([])
    const [page, setPage] = useState(0);

    useEffect(() => {
        async function fetchJobIds() {
            try {
                const res = await fetch(JOB_STORIES_URL);
                const data = await res.json();
                setIdJobs(data);
            } catch (e) {
                console.log('fail fetct job id')
            }
        }
        fetchJobIds();
    }, [])

    useEffect(() => {
        if (idJobs.length === 0) {
            return;
        }
         async function getJobs() {
            try {
                const start = page * JOBS_PER_PAGE; // 1 * 6 = 6
                const end = start + JOBS_PER_PAGE; // 6 + 6 = 12
                const selectedIdJobs = idJobs.slice(start, end);
                const jobForPage = await Promise.all(
                    selectedIdJobs.map(async (id: number) => {
                        const response = await fetch(`${JOB_URL}/${id}.json`)
                        return response.json()
                    }),
                )
                setJobsDetails(prevState => [...prevState, ...jobForPage])
            } catch (error) {
                console.error(error)
            }
        }
        getJobs()
    }, [idJobs, page])

    return (
        <main className="min-h-screen bg-gray-100 p-3 text-black">
            <h1 className="mb-5 text-xl font-bold text-orange-600">
                Jobs Board
            </h1>

            {jobsDetails.map((job) => (
                <article key={job.id} className="mb-3 rounded border bg-white p-3">
                    <h2 className="font-bold">
                        {job.title}
                    </h2>

                    <p className="text-sm text-gray-600">
                        By {job.by} · {new Date
                        (job.time * 1000).toLocaleString()}
                    </p>
                </article>
            ))}

            <button
                onClick={() => setPage(prevState => prevState + 1)}
                className="rounded bg-orange-600 px-3 py-2 text-white cursor-pointer"
            >
                Load more jobs
            </button>
        </main>
    )
}
