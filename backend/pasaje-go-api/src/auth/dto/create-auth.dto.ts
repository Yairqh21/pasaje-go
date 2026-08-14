export class CreateAuthDto {

   // uid: string; // integer [primary key]
    username: string; // varchar [not null, unique]    // 🚩 debe ser único
    password: string;
    email: string; // varchar [not null, unique]       // 🚩 debe ser único
    phone: string //varchar
    id_number: string // varchar [not null, unique]   // 🚩 documento único
    role: string // varchar [not null]                // pasajero, admin, chofer
    //created_at: Date // timestamp

}
