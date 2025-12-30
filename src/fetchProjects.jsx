import { createClient } from 'contentful';
import { useEffect, useState } from 'react';

const client = createClient({
    space: import.meta.env.VITE_API_SPACE,
    environment: 'master',
    accessToken: import.meta.env.VITE_API_KEY,
});

export const useFetchProjects = () => {
    const [loading, setLoading] = useState(true);
    const [projects, setProjects] = useState([]);

    const getData = async () => {
        try {
            const response = await client.getEntries({ content_type: ['Sebas Silva Projects'] });
            const projects = response.items.map((item) => {
                // destructuring the properties that we nees
                const { title, url, image } = item.fields;
                const id = item.sys.id;
                const img = image?.fields?.file?.url;
                return { title, url, id, img };
            });
            setProjects(projects);
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    return { loading, projects };
};

//? this will be inside our custom hook => useFetchProjects
/*
client
    .getEntries({ content_type: ['Sebas Silva Projects'] }) // name of Content Type in contentful.com
    .then((response) => console.log(response))
    .catch(console.error);
*/
