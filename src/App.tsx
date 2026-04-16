import React, { useState, useEffect } from 'react'; /// 导入 useState
import Header from './components/Header';
import Nav from './components/Nav';
import MainContent from './components/MainContent';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import styles from './App.module.css'; // CSS Module 导入
import { ThemeProvider, useTheme } from './context/ThemeContext';


const App: React.FC = () => {
  const ThemeWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { theme } = useTheme();

    useEffect(() => {
      // 将主题类名添加到 body 上
      document.body.className = theme;
    }, [theme]);

    return <>{children}</>;
  };
  const [blogTitle] = useState<string>("我的技术博客");
  const handleSubscribe = (email: string) => {
    console.log("App 组件收到了订阅邮箱:", email);
    // 这里可以添加发送到后端的逻辑
    alert(`感谢订阅！邮箱 ${email} 已收到。`);
  };
  <Sidebar onSubscribe={handleSubscribe} />
  return (
    <ThemeProvider>
      <ThemeWrapper>
        <div className={styles.pageLayout}>
          {/* 语义化标签：页眉区域 */}
          {/* 通过自定义属性 title 将数据传递给 Header 组件 */}
          <Header title={blogTitle} />
          {/* 语义化标签：导航区域 */}
          <Nav />
          {/* 语义化标签：主要内容区域 */}
          <MainContent />
          {/* 语义化标签：侧边栏区域（广告/相关链接） */}
          <Sidebar />
          {/* 语义化标签：页脚区域 */}
          {<Footer />}
        </div>
      </ThemeWrapper>
    </ThemeProvider>
  );
};

export default App;