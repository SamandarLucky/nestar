import { Args, ArgsType, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { InternalServerErrorException, UseGuards} from '@nestjs/common';
import { AgentsInquiry, Logininput, MemberInput } from '../../libs/dto/member/member.input';
import { Member, Members } from '../../libs/dto/member/member';
import { AuthGuard } from '../auth/guards/auth.guard';
import { AuthMember } from '../auth/decorators/authMember.decorator';
import * as mongoose from "mongoose"
import { MemberType } from '../../libs/enums/member.enum';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { MemberUpdate } from '../../libs/dto/member/member.update';
import { shapeIntoMongoObjectId } from '../../libs/config';
import { WithoutGuard } from '../auth/guards/without.guard';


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

    @UseGuards(AuthGuard)
    @Mutation(() => Member)
    public async updateMember(
        @Args("input") input: MemberUpdate,
        @AuthMember("_id") memberId: mongoose.ObjectId): Promise<Member> {
        console.log("Mutation: updateMember");
        delete input._id;
        return await this.memberService.updateMember(memberId, input);
    }

    @UseGuards(WithoutGuard)
    @Query(() => Member)
    public async getMember(
        @Args("memberId") input: string, 
        @AuthMember('_id') memberId: mongoose.ObjectId): Promise<Member> {
        console.log("Query: getMember");
        const targetId = shapeIntoMongoObjectId(input);
        return await this.memberService.getMember(memberId, targetId);
    }

    @UseGuards(WithoutGuard)
    @Query(() => Members)
    public async getAgents(
        @Args("input") input: AgentsInquiry, 
        @AuthMember('_id') memberId: mongoose.ObjectId): Promise<Members> {
        console.log("Query: getAgents");
        return this.memberService.getAgents(memberId, input);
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

