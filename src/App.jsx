import { useState, useEffect, useMemo } from 'react'
import './App.css'
import { Routes, Route } from "react-router";
import Layout from './components/Layout';
import Posts from './pages/posts';
import Home from './pages/home';
import PostDetail from './pages/PostDetail';
import NotFound from './pages/NotFound';
import PostNew from './pages/PostNew';
import PostEdit from './pages/PostEdit';



function App() {

  const [posts, setPosts] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        const res = await fetch('/data/blog.json');
        if (!res.ok) throw new Erroe('데이터를 불러오지 못했습니다');
        const data = await res.json();
        if (alive) setPosts(data);
      } catch (e) {
        console.log(e);
        if (alive) setPosts([]); //에러 발생 시 빈배열
      } finally {
        setLoaded(true);
      }
    })();

    return () => {
      alive = false;
    }

  }, []);

  const onDelete = (id) => {
    // id가 일치하지 않은 애들 필터링
    setPosts(prev => prev.filter(p => p.id !== id))
  }

  const nextId = useMemo(() => {
    //posts의 배열이 바꼈을 때 재정비
    const maxId = Math.max(...posts.map(p => p.id));
    return maxId + 1;    
  }, [posts]);


  const onCreate = (title, content) => {
    console.log(title, content);
    const newPost = {
      id: nextId, 
      title: title.trim(), 
      content: content.trim(), 
      createdAt: new Date().toISOString().slice(0, 10)
    }
    //최신글이 앞에 노출
    setPosts((prev)=>[newPost, ...prev]);
    return nextId;
  }

  const onUpdate = (id, {title, content}) => {
    setPosts((prev)=>prev.map(p=>p.id === id 
      ? {...p, title: title.trim(), content: content.trim()} 
      : p));
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout loaded={loaded} />}>
          <Route index element={<Home posts={posts} />} />
          <Route path="posts" element={<Posts posts={posts} />} />
          <Route path="write" element={<PostNew onCreate={onCreate} />} />
          <Route path="posts/:id" element={<PostDetail posts={posts} onDelete={onDelete} />} />
          <Route path="posts/:id/edit" element={<PostEdit posts={posts} onUpdate={onUpdate} />} />
          {/* "*" 캐치올 또는 스타 세그먼트라 함 위의 링크 외에 모든 경로를 말함 404처리 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
