import { IsString, IsInt, IsBoolean, IsNotEmpty, Min, MaxLength, Max, IsEnum, IsNumber } from "class-validator";
import { ShirtColor, ShirtTypes, ShirtUsage } from "../enums/shirts.enums.js";

export class CreateShirtDto {
    @IsInt({ message: "Produktnumret måste vara i sffror" })
    // @IsNotEmpty({ message: "Du måste ange ett produktnummer" })
    @Min(10000000, { message: "Produktnumret måste vara exakt 8 siffror långt" })
    @Max(99999999, { message: "Produktnumret måste vara exakt 8 siffror långt" })
    prod_nr: number;

    @IsString({ message: "Produktnamnet måste vara en textsträng" })
    @IsNotEmpty({ message: "Du måste ange ett namn på produkten" })
    @MaxLength(200)
    prod_name: string;

    @IsEnum(ShirtColor, { message: "Du kan bara välja mellan röd, blå, grön, gul, turkos, svart och vit" })
    color: string;
    
    @IsEnum(ShirtUsage, { message: "Du kan bara välja mellan livsmedel, industri och vård" })
    usage: string;

    @IsEnum(ShirtTypes, { message: "Du kan bara välja mellan skjorta, t-shirt, tröja och tunika" })
    types: string;
    
    //false = långärmad, true = kortärmad
    @IsBoolean({ message: "Det här fältet måste vara antingen 'true' eller 'false'" })
    // @IsNotEmpty({ message: "Du måste ange vilken ärmlängd överdelen har" })
    arm_length: boolean;

    @IsBoolean({ message: "Det här fältet måste vara antingen 'true' eller 'false'" })
    // @IsNotEmpty({ message: "Du måste ange om överdelen är i fleece" })
    fleece: boolean;

    @IsBoolean({ message: "Det här fältet måste vara antingen 'true' eller 'false'" })
    // @IsNotEmpty({ message: "Du måste ange om överdelen har en dragkedja" })
    zipper: boolean;

    @IsNumber({ maxDecimalPlaces: 2 }, { message: "Priset måste vara ett nummer med max två decimaler" })
    @Min(0, { message: "Priset kan inte vara mindre än 0" })
    // @IsNotEmpty({ message: "Du måste ange ett pris, det kan ha två decimaler" })
    price: number;

    @IsInt({ message: "Antalet måste vara i sffror" })
    @Min(0, { message: "Antalet kan inte vara mindre än 0" })
    @IsNotEmpty({ message: "Du måste ange ett antal" })
    nr_of: number;
}
