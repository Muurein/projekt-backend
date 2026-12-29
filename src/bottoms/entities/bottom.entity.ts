import { Entity, PrimaryGeneratedColumn, Column, Check } from "typeorm";
import { BottomColor, BottomUsage } from "../enums/bottoms.enums.js";

@Entity("bottoms")
@Check("'prod_nr' >= 10000000 AND 'prod_nr' <= 99999999") //produktnumret ska alltid vara 8 siffror
@Check("'price' >= 0") //priset får aldrig vara mindre än 0
@Check("'nr_of' >= 0") //antalet får aldrig vara mindre än 0

export class Bottom {
    @PrimaryGeneratedColumn()
    id: number;

    @Column("int", { unique: true })
    prod_nr: number;

    @Column("varchar", { length: 200 })
    prod_name: string;

    //man ska kunna välja mellan ett satt antal färger
    @Column({ type: "enum", enum: BottomColor }) 
    color: BottomColor;

    //man ska kunna välja mellan ett satt antal områden
    @Column({ type: "enum", enum: BottomUsage}) 
    usage: BottomUsage;

    @Column({ default: false })
    stretch: boolean;

    @Column({ default: false })
    shorts: boolean;

    //max 10 siffror, max 2 decimaler
    @Column("decimal", { precision: 10, scale: 2 })
    price: number;

    @Column("int")
    nr_of: number;
}

