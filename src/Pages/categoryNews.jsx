import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { useParams } from 'react-router';
import NewsCard from '../Componets/NewsCard';

const categoryNews = () => {
    const {id}= useParams();
     const data = useLoaderData();
    // console.log(data)
    const [categoryNews,setCategoryNews] = useState([]);
   
   
    useEffect(()=>{
        if(id =="0"){
            setCategoryNews(data);
            return;
        }
        else if (id == "1"){
                    const filterNews = data.filter(news=>news.others.is_today_pick == true);
     
                    setCategoryNews(filterNews);

        } else{
 const filterNews = data.filter(news=>news.category_id == id);
        console.log(filterNews)
       setCategoryNews(filterNews);
    
        }
       
    },[data,id])
    
    return (
        <div>
             <h2 className='font-bold mx-10 mb-5'>Total <span className='text-yellow-500'>{categoryNews.length} </span>  Found</h2>       
             <div className='grid grid-cols-1 gap-5'>
                 {
                    categoryNews.map(news =><NewsCard key={news.id} news={news }></NewsCard>)
                 }
             </div>
       
        </div>
    );
};

export default categoryNews;