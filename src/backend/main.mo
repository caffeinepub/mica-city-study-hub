import Time "mo:core/Time";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  // Mixins
  type AccessControlState = AccessControl.AccessControlState;
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // Types
  type Timestamp = Time.Time;
  type VideoId = Text;
  type Subject = Text;
  type CommentId = Nat;
  type LikeRecord = {
    userId : Principal;
    videoId : VideoId;
  };

  type Video = {
    id : VideoId;
    title : Text;
    description : Text;
    subject : Subject;
    thumbnailUrl : Text;
    video : Storage.ExternalBlob;
    viewCount : Nat;
    likeCount : Nat;
    videoLength : Nat;
    createdAt : Timestamp;
  };

  module Video {
    public func compareByTitle(video1 : Video, video2 : Video) : Order.Order {
      Text.compare(video1.title, video2.title);
    };

    public func compareBySubject(video1 : Video, video2 : Video) : Order.Order {
      switch (Text.compare(video1.subject, video2.subject)) {
        case (#equal) { compareByTitle(video1, video2) };
        case (order) { order };
      };
    };
  };

  type Comment = {
    id : CommentId;
    videoId : VideoId;
    author : Principal;
    text : Text;
    createdAt : Timestamp;
  };

  // State
  var nextCommentId = 1;
  let videos = Map.empty<VideoId, Video>();
  let comments = Map.empty<CommentId, Comment>();
  let subjects = Map.empty<Subject, Nat>();

  // Video Management (Admin Only)
  public shared ({ caller }) func createVideo(video : Video) : async () {
    requireAdmin(caller);
    videos.add(video.id, video);
    addSubject(video.subject);
  };

  public shared ({ caller }) func updateVideo(video : Video) : async () {
    requireAdmin(caller);
    if (not videos.containsKey(video.id)) {
      Runtime.trap("Video does not exist");
    };
    videos.add(video.id, video);
    addSubject(video.subject);
  };

  public shared ({ caller }) func deleteVideo(videoId : VideoId) : async () {
    requireAdmin(caller);
    if (not videos.containsKey(videoId)) {
      Runtime.trap("Video does not exist");
    };
    videos.remove(videoId);
  };

  // Video Interactions
  public shared ({ caller }) func likeVideo(videoId : VideoId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can like videos");
    };
    switch (videos.get(videoId)) {
      case (null) { Runtime.trap("Video does not exist") };
      case (?video) {
        let updatedVideo = {
          video with likeCount = video.likeCount + 1;
        };
        videos.add(videoId, updatedVideo);
      };
    };
  };

  public shared ({ caller }) func incrementViewCount(videoId : VideoId) : async () {
    switch (videos.get(videoId)) {
      case (null) { Runtime.trap("Video does not exist") };
      case (?video) {
        let updatedVideo = {
          video with viewCount = video.viewCount + 1;
        };
        videos.add(videoId, updatedVideo);
      };
    };
  };

  // Video Queries
  public query ({ caller }) func getAllVideos() : async [Video] {
    getSortedVideos();
  };

  public query ({ caller }) func getVideosBySubject(subject : Subject) : async [Video] {
    let filtered = videos.values().toArray().filter(func(v) { v.subject == subject });
    filtered.sort(Video.compareByTitle);
  };

  public query ({ caller }) func getVideo(videoId : VideoId) : async ?Video {
    videos.get(videoId);
  };

  // Comments
  public shared ({ caller }) func addComment(videoId : VideoId, text : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add comments");
    };
    if (not videos.containsKey(videoId)) {
      Runtime.trap("Video does not exist");
    };

    let comment : Comment = {
      id = nextCommentId;
      videoId;
      author = caller;
      text;
      createdAt = Time.now();
    };

    comments.add(nextCommentId, comment);
    nextCommentId += 1;
  };

  public query ({ caller }) func getCommentsByVideo(videoId : VideoId) : async [Comment] {
    comments.values().toArray().filter(func(c) { c.videoId == videoId });
  };

  // Subjects
  public shared ({ caller }) func getSubjects() : async [Subject] {
    subjects.keys().toArray();
  };

  func addSubject(subject : Subject) {
    switch (subjects.get(subject)) {
      case (null) { subjects.add(subject, 1) };
      case (?count) { subjects.add(subject, count + 1) };
    };
  };

  // Utility Functions
  func getSortedVideos() : [Video] {
    videos.values().toArray().sort(Video.compareBySubject);
  };

  func requireAdmin(caller : Principal) {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin access required");
    };
  };

  // Query Functions (Helpers)
  func getVideoInternal(videoId : VideoId) : Video {
    switch (videos.get(videoId)) {
      case (null) { Runtime.trap("Video does not exist") };
      case (?video) { video };
    };
  };
};
