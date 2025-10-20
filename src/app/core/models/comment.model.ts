/**
 * interfaz que define la estructura de los comentarios 
 */

export interface Comment{
    id: string;
    postId: string;
    userId: string;
    username: string;
    userAvatar?: string;
    content: string;
    like: string[];
    createdAf: Date;
    updateAt: Date;

}
/**
 * interfaz para crear un comentario 
 */

export interface CreateComment {
    postId:String;
    content: string;
}

/**
 * interfaz para actualizar un comentario 
 
 */

export interface updateComment{
    content:string;
}
