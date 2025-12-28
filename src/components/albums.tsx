import { useEffect, useState } from "react";
import { apiLink } from "../api_links";
import type { apiAlbum } from "../assets/types/type";
import axios from "axios";

const Albums = () => {
    const [apiData, setApiData] =  useState<Array<apiAlbum>>([])
    const [error, setError] = useState('')

    //*fetching the api data using async await 
    const fetchDataApi = async() => {
        try{
            const response = await fetch(apiLink)
            const data:Array<apiAlbum> = await response.json()
            if(!response.ok) {throw new Error('warning non connect')}
            setApiData(data)

       
        }
        catch(error){
            console.error('Something Went Wrong Please Try Again ', error)
            setError(`Something Went Wrong Please Try Again ${error}`)

        }
    }


    //* fetching the api data using the AXIOS
    const AxiosDataApi = () => {
        axios.get(apiLink)
            .then((response) => {
                const data = response.data
                setApiData(data)
            })
            .catch((error) => {
                setError(`Something Went Wrong Please Try Again ${error}`)
            })
    }


    // * fetching the api data using the PROMISES

    const PromisDataApi = () => {
        fetch(apiLink)
            .then((response) => {
                if(!response.ok){
                    throw new Error('No Response From the server')
                }
                return response.json()
            })
            .then((fetchData) => {
                setApiData(fetchData)
            })
            .catch((error) =>{
                setError(`No Error Found ${error}`)
            })
    }

    useEffect(() => {
        // fetchDataApi()
        // AxiosDataApi()
        PromisDataApi()
    }, [])
   

    if (error) {return <div className="text-red-700">{error}</div>}
    return (
        <div className="">
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>userId</th>
                        <th>title</th>
                    </tr>
                </thead>

                <tbody>
                    {apiData?.map((item) =>{
                        return(
                            <tr key = {item.id}>
                                <td>{item.id}</td>
                                <td>{item.userId}</td>
                                <td>{item.title}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>

        </div>
    )
}
export default Albums;

// https://www.youtube.com/watch?v=7j-BxqUhsR4&t=2063s  12:40
// https://www.youtube.com/watch?v=00lxm_doFYw

/*
روش دوم استفاده از fetch api
const fetchDataApi = async() => {
    await fetch(apiLink)
        .then((response) => response.json())
        .then((data:Array<apiAlbum>) => {setApiData(data)})
        .catch((error) => {setError(`Something Went Wrong Please Try Again ${error}`)})
}

 */