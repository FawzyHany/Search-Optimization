import { useEffect, useRef, useState } from "react"
import Card, { type CardInfo } from "./components/Card"

 function App() {


   //Fetch + Lazy Loading
  const [products, setProducts] = useState<CardInfo[]>([]);
  const [ShowMore, setShowMore]= useState<number>(0);
  const ITEMS_PER_PAGE = 10;
  
  function LoadMore() {
    setShowMore(prev => prev + ITEMS_PER_PAGE);
  }
  
  useEffect(() => {
    let isCancelled = false;
  
    async function fetchNextBatch() {
  const response = await fetch(
    `https://dummyjson.com/products/search?q=phone&limit=${ITEMS_PER_PAGE}&skip=${ShowMore}`
  );
  const data = await response.json();

  setProducts(prev => {
    const existingIds = new Set(prev.map(p => p.id));
    const newUniqueProducts = data.products.filter((p:CardInfo) => !existingIds.has(p.id));
    return [...prev, ...newUniqueProducts];
  });
}
  
    fetchNextBatch();
  
    return () => {
      isCancelled = true; 
    };
  }, [ShowMore]);


  //Search + Debounce
  const [searchResults, setSearchResults]=useState<CardInfo[]>([]);
  const [query, setquery]=useState<string>("");
  const [CacheQuery, setCacheQuery]=useState<string[]>([])

  async function SearchContentFn(input:string){
    const response= await fetch(`https://dummyjson.com/products/search?q=${input}&limit=50`);
    const data= await response.json();
   return data.products;
  }

useEffect(()=>{
  let ignore=false;

  const timeout=setTimeout(()=>{
    if (CacheQuery.includes(query)&&!ignore&&query.trim().length > 0){
      cache.current.get(query);
      setSearchResults(cache.current.get(query)|| [])
      return;
    }
   
    SearchContentFn(query).then(data=>{
    if (!ignore&&query.trim().length > 0){setSearchResults(data); setCacheQuery(prev=>[...prev,query])}
  })},1000);
  return()=>{clearTimeout(timeout);  ignore = true;}
},[query])

  const isSearching= query.trim().length>0;



  //Caching
  const cache=useRef<Map<string,CardInfo[]>>(new Map());

  function CacheSystem(){
    if (CacheQuery.length>0){
    if (CacheQuery.length>=10){
      const firstQuery=CacheQuery.shift();
      cache.current.delete(firstQuery || "");
    }
    cache.current.set(CacheQuery[CacheQuery.length-1], searchResults)
  }
  }


  CacheSystem();

console.log(cache)

  return (
    <>
      <div className="mx-auto m-[10px] mt-[30px] w-[80vw]  ">
        <div><input className=" p-2 mb-[80px] w-[80%] border border-gray-400 rounded-2xl" type="text" placeholder="Search..."
        value={query}
        onChange={e=>setquery(e.target.value)}
        /></div>
        <div className="w-[100%] grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-[30px]">
         {isSearching? searchResults.map((p)=><Card key={p.id} id={p.id} images={p.images} title={p.title} description={p.description} />):products.map((p)=><Card key={p.id} id={p.id} images={p.images} title={p.title} description={p.description} />)}
        </div>
        <div className="flex justify-center m-10 ">
        <button onClick={LoadMore} className="p-2 bg-gray-300 cursor-pointer w-[60%]">Load More</button>
        </div>
      </div>
    </>
  )
}

export default App
