import { Entity, PrimaryGeneratedColumn, Column, Check } from "typeorm";
import { ShirtColor, ShirtTypes, ShirtUsage } from "../enums/shirts.enums.js";

@Entity("shirts")
@Check("'prod_nr' >= 10000000 AND 'prod_nr' <= 99999999") //produktnumret ska alltid vara 8 siffror
@Check("'price' >= 0") //priset får aldrig vara mindre än 0
@Check("'nr_of' >= 0") //antalet får aldrig vara mindre än 0

export class Shirt {
    @PrimaryGeneratedColumn()
    id: number;

    @Column("int", { unique: true })
    prod_nr: number;

    @Column("varchar", { length: 200 })
    prod_name: string;

    //man ska kunna välja mellan ett satt antal färger
    @Column({ type: "enum", enum: ShirtColor }) 
    color: ShirtColor;

    //man ska kunna välja mellan ett satt antal områden
    @Column({ type: "enum", enum: ShirtUsage}) 
    usage: ShirtUsage;

    //man ska kunna välja mellan ett satt antal typer
    @Column({ type: "enum", enum: ShirtTypes}) 
    types: ShirtTypes;

    //false = långärmad, true = kortärmad
    @Column({ default: false })
    arm_length: boolean;

    @Column({ default: false })
    fleece: boolean;

    @Column({ default: false })
    zipper: boolean;

    //max 10 siffror, max 2 decimaler
    @Column("decimal", { precision: 10, scale: 2 })
    price: number;

    @Column("int")
    nr_of: number;
}
