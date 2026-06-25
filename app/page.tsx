import Image from "next/image";

export default function Home() {
  return (
    <div>
      <header className="w-[100vw] h-[10vh] bg-gray-300 flex gap-3 justify-around items-center ">
        <h1 className="text-black flex text-3xl ">
          <strong>Matheus Campus</strong>
        </h1>
        <div className="flex gap-3">
          <a href="">home</a>
          <a href="">sobre</a>
          <a href="">portifollo</a>
          <a href="">service</a>
          <a href="">contact</a>
          <a href="">call</a>
        </div>
      </header>
      <main className="w-screen px-35 py-40 flex justify-between">
        <div className="w-5/12">
          <h1>passso nit</h1>
          <h1 className="text-7xl">NITGGAGGAGGGA</h1>
          <h1>Python learn</h1>
          <button className="rounded-2xl"></button>
        </div>
        <div className="w-5/12">
        <img className="rounded-2x1" src="/godofwar.png" alt="" /></div>
      </main>
    </div>
  );
}
