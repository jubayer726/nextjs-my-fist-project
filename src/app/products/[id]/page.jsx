import React from 'react';

const page = async ({params}) => {
    const {id} = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    const data = await res.json();
    return (
        <div>
            <h1>this is product page details: {id}</h1>
            <h1>{data.name}</h1>
        </div>
    );
};

export default page;