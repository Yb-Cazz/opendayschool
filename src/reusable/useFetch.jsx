import { useState, useEffect } from "react";

const useFetch = (url) => {
    const [data, setData] = useState('');
    const [isPending, SetIsPending] = useState(true);
    const [error,setError] = useState('');

    useEffect(() => {


        const fetchData = async() => {
            try{
                const res = await fetch(url);

                if(!res.ok){
                    throw new Error('Could not fetch response');
                    
                }

                const data = await res.json();

                setData(data);
                SetIsPending(false);
                setError(null)
            }catch (err){
                setError(err.message);
                SetIsPending(false)
            }
        }
        fetchData()
    }, [url])

    return {data, isPending, error}
}
 
export default useFetch;