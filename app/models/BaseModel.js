export default class BaseModel{
#id;

constructor(id_value){
    this.#id = id_value;
}

get id(){
    return this.#id;
}
}