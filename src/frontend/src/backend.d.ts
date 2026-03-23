import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Video {
    id: VideoId;
    title: string;
    likeCount: bigint;
    videoLength: bigint;
    thumbnailUrl: string;
    subject: Subject;
    video: ExternalBlob;
    createdAt: Timestamp;
    description: string;
    viewCount: bigint;
}
export type Timestamp = bigint;
export type CommentId = bigint;
export interface Comment {
    id: CommentId;
    createdAt: Timestamp;
    text: string;
    author: Principal;
    videoId: VideoId;
}
export type VideoId = string;
export type Subject = string;
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addComment(videoId: VideoId, text: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createVideo(video: Video): Promise<void>;
    deleteVideo(videoId: VideoId): Promise<void>;
    getAllVideos(): Promise<Array<Video>>;
    getCallerUserRole(): Promise<UserRole>;
    getCommentsByVideo(videoId: VideoId): Promise<Array<Comment>>;
    getSubjects(): Promise<Array<Subject>>;
    getVideo(videoId: VideoId): Promise<Video | null>;
    getVideosBySubject(subject: Subject): Promise<Array<Video>>;
    incrementViewCount(videoId: VideoId): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    likeVideo(videoId: VideoId): Promise<void>;
    updateVideo(video: Video): Promise<void>;
}
