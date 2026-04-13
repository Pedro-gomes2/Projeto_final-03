import axios from "axios";

// Instância  vinculada ao  backend no Render
export const api = axios.create({
    baseURL: 'https://farmacia-nest.onrender.com/',
});

/**
 * Função genérica para buscar dados (GET)
 * @param url - Endpoint da API
 * @param setDados - Função de estado (React) para armazenar o resultado
 */
export const buscar = async (url: string, setDados: Function) => {
    const resposta = await api.get(url);
    setDados(resposta.data);
};

/**
 * Função genérica para cadastrar dados (POST)
 * @param url - Endpoint da API
 * @param dados - Objeto a ser enviado
 * @param setDados - Função para atualizar o estado com a resposta
 */
export const cadastrar = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados);
    setDados(resposta.data);
};

/**
 * Função genérica para atualizar dados (PUT)
 */
export const atualizar = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.put(url, dados);
    setDados(resposta.data);
};

/**
 * Função genérica para deletar dados (DELETE)
 */
export const deletar = async (url: string) => {
    await api.delete(url);
};