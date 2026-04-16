import React from 'react';
import styles from './MainContent.module.css';

// 定义一篇文章的数据结构，就像定义一个“文章对象”的模板
// TypeScript 的特性，帮助我们规范数据格式
interface Article {
  id: number;
  title: string;
  date: string;
  author: string;
  contentSections: {
    title: string;
    text: string;
    code?: string; // 可选的代码块内容
  }[];
  tags: string[];
}

const MainContent: React.FC = () => {
  // 这里就是我们动态数据的地方！用 const 声明一个常量，存储文章数据。
  // 未来，这些数据可以从服务器获取，但目前我们先模拟（Mock）一些数据。
  const articles: Article[] = [
    {
      id: 1,
      title: "理解 JavaScript 闭包",
      date: "2030-08-10",
      author: "zws",
      contentSections: [
        {
          title: "什么是闭包？",
          text: "闭包是指有权访问另一个函数作用域中的变量的函数。创建闭包的常见方式是在一个函数内部创建另一个函数。"
        },
        {
          title: "实际应用场景",
          text: "闭包常用于模块化、数据私有化、函数柯里化等场景。例如，可以使用闭包创建私有变量：",
          code: `function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}`
        }
      ],
      tags: ["JavaScript", "前端"]
    },
    {
      id: 2,
      title: "CSS Grid 入门",
      date: "2030-08-15",
      author: "zws",
      contentSections: [
        {
          title: "什么是Grid布局？",
          text: "Grid 是二维布局系统，可同时处理行和列。通过将容器定义为网格，可以轻松地将子元素放置到任何你想要的位置。"
        }
      ],
      tags: ["CSS", "布局"]
    }
  ];

  return (
    <main className={styles.main}>
      {/* 使用 map 函数遍历 articles 数组，为每篇文章生成一个 <article> 组件 */}
      {articles.map((article) => (
        <article key={article.id} className={styles.article}>
          <header className={styles.articleHeader}>
            {/* 通过 {} 将JavaScript变量插入到JSX中 */}
            <h2>{article.title}</h2>
            <p>发布于 <time dateTime={article.date}>{article.date}</time> by {article.author}</p>
          </header>

          {/* 同样使用 map 来遍历内容章节 */}
          {article.contentSections.map((section, index) => (
            <section key={index} className={styles.section}>
              <h3>{section.title}</h3>
              <p>{section.text}</p>
              {section.code && ( // 条件渲染：如果存在 code 属性，则显示代码块
                <pre className={styles.codeBlock}>
                  {section.code}
                </pre>
              )}
            </section>
          ))}

          <footer className={styles.articleFooter}>
            <p>
              标签:{' '}
              {article.tags.map((tag, tagIndex) => (
                // 为每个标签生成一个链接，用条件判断是否添加逗号
                <span key={tagIndex}>
                  <a href="#">{tag}</a>
                  {tagIndex < article.tags.length - 1 && ', '}
                </span>
              ))}
            </p>
          </footer>
        </article>
      ))}

      {/* 营销高亮 CTA 区域保持不变 */}
      <div className={styles.highlightCta}>
        <p><mark className={styles.mark}>🔥 热门教程：</mark> 想要掌握更多前端技巧？<a href="#">点击这里订阅我的 newsletter</a>，每周推送干货！</p>
      </div>
    </main>
  );
};

export default MainContent;