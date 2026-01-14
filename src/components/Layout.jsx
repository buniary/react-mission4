import { Outlet } from "react-router";
import Header from "./Header";

function Layout({loaded}) {
  return (
    <div>
      <Header />

      {/* {loaded === flase ? <p>로딩중</p> : <Outlet />} */}
      {!loaded ? <p>로딩중...</p> : <Outlet />}
    </div>

  )
}

export default Layout;