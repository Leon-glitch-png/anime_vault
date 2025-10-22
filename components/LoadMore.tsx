"use client"
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import {useEffect, useState} from "react";
// import { AnimeProp } from "./AnimeCard";
import fetchData from "@/app/action";
// import { AnimeProp } from "./AnimeCard";
// import AnimeCard from "./AnimeCard";

export type AnimeCard  = JSX.Element
function LoadMore() {
  const { ref, inView } = useInView();
  const [data, setData] = useState<AnimeCard[]>([])
  const [page, setPage] = useState(2);
  useEffect(() => {
    if (inView) {
      fetchData(page).then((res) => {
        setData((prev) => [...prev, ...res])
        setPage((prev) => prev + 1)
      })
    }
  }, [inView, data, page]);

  return (
    <>
    <section className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
        {data}
      </section>
      <section className="flex justify-center items-center w-full" ref={ref}>
        <div>
          <Image
            src="./spinner.svg"
            alt="spinner"
            width={56}
            height={56}
            className="object-contain"
          />
        </div>
      </section>
    </>
  );
}

export default LoadMore;
