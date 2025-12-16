import { publicClient } from "../client";

export const getActiveAsset = () =>
    publicClient.get('https://api.siprima.digitaltech.my.id/api/assets')
        .then(res => res.data);
