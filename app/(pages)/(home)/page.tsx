import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Head from "next/head";
import { Metadata } from "next";

type Props = {
  params: { slug: string };
};

type User = {
  id: number;
  name: string;
  email: string;
};

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store", // forces SSR
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const users = await getUsers();
  return {
    title: `${users[0]?.name} | Home Page`,
    description: `Read the article about`,
  };
}

export default async function Home({ params }: Props) {
  console.log("params", params);
  const users = await getUsers();
  console.log("users", users[0]?.name);

  return (
    <>
      <Head>
        <title>Home page</title>
      </Head>

      <div className={styles.page}>
        <main className={styles.main}>
          <Link href="about">About</Link>
        </main>
        <footer className={styles.footer}></footer>
      </div>
    </>
  );
}
