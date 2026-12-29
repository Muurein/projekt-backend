import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("users")

export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column("varchar", { length: 200, unique: true })
    fullname: string;

    @Column("varchar", { length: 200 })
    email: string;

    @Column("varchar", { length: 255 })
    passwordHash: string;
}
