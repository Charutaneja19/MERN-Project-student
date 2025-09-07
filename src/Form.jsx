import { useState } from 'react';
import { useParams , useSearchParams} from 'react-router-dom';
import axios from 'axios';
function Form() {
    const [searchParams] = useSearchParams();
    const [data, setData] = useState({
        name: searchParams.get('name') || '',
        class: searchParams.get('class') || '',
        email: searchParams.get('email') || '',
        password: searchParams.get('password') || '',
    });

    async function handleSubmit() {
        if(searchParams.get('name')){
            const response = await axios.post(`http://localhost:8000/edit/student/${searchParams.get('name')}`, data);
        }
        const response = await axios.post('http://localhost:8000/add/student', data);

    }
    const params = useParams();
    if (params?.name) {
        setData({ ...data, name: params.name });
    }
    if (params?.email) {
        setData({ ...data, email: params.email });
    }
    if (params?.password) {
        setData({ ...data, password: params.password });
    }
    if (params?.class) {
        setData({ ...data, class: params.class });
    }
    return (
        <>
            Name:<input type="text" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} /><br />
            Class:<input type="text" value={data.class} onChange={(e) => setData({ ...data, class: e.target.value })} /><br />
            Email:<input type="text" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} /><br />
            Password:<input type="text" value={data.password} onChange={(e) => setData({ ...data, password: e.target.value })} /><br />
            <button onClick={handleSubmit}>Submit</button>
        </>
    )
}

export default Form;