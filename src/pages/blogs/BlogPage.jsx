import { useQuery } from '@tanstack/react-query';
import React from 'react'
import { useParams } from 'react-router-dom';
import Loader from '../../components/common/Loader';

const BlogPage = () => {
  const {id} = useParams();
  const query = useQuery({
    queryKey: ['blog', id],
    queryFn: async () => {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      return await response.json();
    }
  });
  return (
    <>
      {query.isLoading && <div><Loader size={48}/></div>}
      <h1 className=''>{query.data?.title}</h1>
      <p>{query.data?.body}</p>
    </>
  )
}

export default BlogPage