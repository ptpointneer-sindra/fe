
import { client } from "../client";

export const getInstansi = () =>
    client.get('/api/instansi')
        .then(res => res.data);