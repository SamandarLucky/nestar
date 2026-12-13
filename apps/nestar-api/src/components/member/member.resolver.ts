import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { InternalServerErrorException, UseGuards} from '@nestjs/common';
import { Logininput, MemberInput } from '../../libs/dto/member/member.input';
import { Member } from '../../libs/dto/member/member';
import { AuthGuard } from '../auth/guards/auth.guard';
import { AuthMember } from '../auth/decorators/authMember.decorator';
import {ObjectId} from "bson"
import { MemberType } from '../../libs/enums/member.enum';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';


@Resolver()
export class MemberResolver {
    constructor( private readonly memberService: MemberService) {}

    // Query va mutation mantiqlari hosil qlamiz
    @Mutation(() => Member)
    public async signup(@Args('input') input: MemberInput): Promise<Member> {    
        console.log("Mutation: signup");  
        return await this.memberService.signup(input);
    }

    @Mutation(() => Member)
    public async login(@Args('input') input: Logininput): Promise<Member> {
        console.log("Mutation: login");
        return await this.memberService.login(input);
    }

    // Authenticated users only (ADMIN,USER,AGENT)
    @UseGuards(AuthGuard)
    @Mutation(() => String)
    public async updateMember(@AuthMember("_id") memberId: ObjectId): Promise<string> {
        console.log("Mutation: updateMember");
        console.log("memberId", memberId);
        return await this.memberService.updateMember();
    }


    @UseGuards(AuthGuard)
    @Query(() => String)
    public async checkAuth(@AuthMember("memberNick") memberNick: string): Promise<string> {
        console.log("Query: checkAuth");
        return `Hi ${memberNick}`;
    }

    @UseGuards(AuthGuard)
    @Query(() => String)
    public async checkAuthRoles(@AuthMember() AuthMember: Member): Promise<string> {
        console.log("Query: checkAuthRoles");
        return `Hi ${AuthMember.memberNick}, you are ${AuthMember.memberType}`;
    }

    @Query(() => String)
    public async getMember(): Promise<string> {
        console.log("Query: getMember");
        return await this.memberService.getMember();
    }

    /* ADMIN */

    // Authorization: ADMIN
    @Roles(MemberType.ADMIN)
    @UseGuards(RolesGuard)
    @Mutation (() => String) 
    public async getAllMembersByAdmin(): Promise<string> {
        return await this.memberService.getAllMembersByAdmin();
    }

    
    // Authorization: ADMIN
    @Roles(MemberType.ADMIN)
    @Mutation(() => String)
    public async updateMemberByAdmin(): Promise<string> {
        console.log("Mutation: updateMemberByAdmin");
        return await this.memberService.updateMemberByAdmin();
    }
}

