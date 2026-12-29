import { IsString, IsBoolean, IsNotEmpty, MinLength, MaxLength, Max, IsEnum, IsNumber, IsEmail } from "class-validator";
import { OneShotDigestOptionsWithBufferEncoding } from "node:crypto";

export class CreateUserDto {
    @IsString({ message: "Ditt namn måste vara en textsträng" })
    @IsNotEmpty({ message: "Du måste ange ditt fullständiga namn" })
    @MaxLength(200)
    fullname: string;

    @IsEmail({}, { message: "Du måste ange din e-postadress"})
    @IsNotEmpty({ message: "Du måste ange din e-postadress" })
    @MaxLength(200)
    email: string

    @IsString({ message: "Lösenordet måste vara en textsträng" })
    @MinLength(12, {message: "Lösenordet måste innehålla minst 12 tecken" })
    @MaxLength(100, { message: "Lösenordet får innehålla maximalt 128 tecken" })
    passwordHash: string
}
