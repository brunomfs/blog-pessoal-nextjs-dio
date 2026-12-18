import { api } from '../src/services/api'

export const getPosts = async () => {
    const {data} = await api.get('/posts'); 

    if(data){
        return data;
    }

    return []
}

export const getPostById = async (id) => {
    const { data } = await api.get('/posts', {
        params: { id: `eq.${id}`, limit: 1 },
    });

    return data[0] ?? null;
};
