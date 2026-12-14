import { Field, ObjectType } from "@nestjs/graphql";
import type { ObjectId } from "mongoose";
import { ViewGroup } from "../../enums/view.enum";

// DTO
@ObjectType()
export class View {
    @Field(() => String)
    _id: ObjectId;

    @Field(() => ViewGroup)
    viewGroup: ViewGroup;

    @Field(() => String)
    viewRefId: ObjectId;

    @Field(() => String)
    memberid: ObjectId;
    
    @Field(() => Date)
    createdAt?: Date;

    @Field(() => Date)
    updatedAt?: Date;
}


//  116 dars 30 minut qoldi need to complete