import { registerEnumType } from "@nestjs/graphql";
import { Dir } from "fs";

export enum Message {
    SOMETHING_WENT_WRONG = "Something went wrong!",
    NO_DATA_FOUND = "No data is found!",
    CREATE_FAILED = "Create is failed!",
    UPDATE_FAILED = "Update is failed!",
    REMOVE_FAILED = "Remove failed!",
    UPLOAD_FAILED = "Upload failed!",
    BAD_REQUEST = "Bad Request!",

    USED_MEMBER_NICK_OR_PHONE="Already used phone or nick!",
    NO_MEMBER_NICK = "No member with that member nickname!",
    BLOCKED_USER = "You have been blocked! contact restaurant",
    USED_NICK_PHONE = "You are inserting already used nick or phone!",
    WRONG_PASSWORD = "Wrong Password entered, please try again!",
    NOT_AUTHENTICATRD = "You are not authenticated, Please login first!",
    TOKEN_CREATION_FAILED = "Token creation Error!",
    TOKEN_NOT_EXIST = "Token not exist",
    SELF_SUBSCRIPTION_DENIED = "Self subscription denied!",
    NOT_ALLOWED_REQUEST = "Not Allowed Request!",
    PROVIDE_ALLOWED_FORMAT = "Provide allowed format!",
    ONLY_SPECIFIC_ROLES_ALLOWED = "Only specific roles allowed!"
}

export enum Direction {
    ASC = 1,
    DESC = -1,
}
registerEnumType(Direction, {name: "Direction"});