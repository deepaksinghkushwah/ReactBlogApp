import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import Loader from '../../components/common/Loader'
import { capitalizeFirstLetter } from '../../utils/text'

const fetchBlogs = async (page, limit) => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_limit=${limit}&_page=${page}`
  )
  const data = await response.json()
  // get total count from headers
  const total = response.headers.get('x-total-count')
  return { data, total: Number(total) }
}

const BlogsPage = () => {
  const limit = 15;
  const [page, setPage] = useState(1);

  const query = useQuery({
    queryKey: ['blogs', page],
    keepPreviousData: true,
    queryFn: () => fetchBlogs(page, limit),
  });

  const blogs = query.data?.data ?? [];
  const totalRecords = query.data?.total ?? 0;
  const totalPages = Math.ceil(totalRecords / limit);

  return (
    <>
      <h1>Blogs</h1>
      {query.isLoading && (
        <div>
          <Loader size={48} />
        </div>
      )}

      {blogs.map((blog) => (
        <div key={blog.id}>
          <Link to={`/blog/${blog.id}`}>
            {capitalizeFirstLetter(blog.title)}
          </Link>
        </div>
      ))}

      {/* Pagination */}
      <div className="flex gap-2 items-center justify-center mt-4">
        {/* Prev */}
        <button
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
          disabled={page === 1}
          className={`px-3 py-1 rounded border ${
            page === 1
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 text-white'
          }`}
        >
          Prev
        </button>

        {/* Page numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            onClick={() => setPage(num)}
            className={`px-3 py-1 rounded border ${
              page === num
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {num}
          </button>
        ))}

        {/* Next */}
        <button
          onClick={() => setPage((old) => Math.min(old + 1, totalPages))}
          disabled={page === totalPages}
          className={`px-3 py-1 rounded border ${
            page === totalPages
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 text-white'
          }`}
        >
          Next
        </button>
      </div>
    </>
  )
}

export default BlogsPage
