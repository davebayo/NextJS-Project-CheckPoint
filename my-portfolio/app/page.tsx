import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <nav className="mb-8 space-x-4">
        <a href="/" className="text-blue-600">Home</a>
        <a href="/about" className="text-blue-600">About</a>
        <a href="/projects" className="text-blue-600">Projects</a>
        <a href="/contact" className="text-blue-600">Contact</a>
      </nav>

      <Image
        src="/me.jpg"
        alt="My profile picture"
        width={200}
        height={200}
        className="rounded-full shadow-lg"
        priority
      />

      <h1 className="mt-6 text-3xl font-bold">Hello, I’m David 👋</h1>
      <p className="mt-2 text-lg text-gray-600">
        Welcome to my portfolio website. I build modern web apps with Next.js.
      </p>
    </div>
  );
}
