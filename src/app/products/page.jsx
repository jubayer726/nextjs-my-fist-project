import Link from 'next/link';
import React from 'react';

const productsPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const data = await res.json()
    // console.log(data);
    return (
       <div className='flex gap-4 flex-col p-5'>
            {
            data.map(user=><Link key={user.id} href={`/products/${user.id}`} >{user.name}</Link>)
            }
       </div>
    );
};

export default productsPage;