export async function fetchMemberGithubProfiles(members) {
  const enriched = await Promise.all(
    members.map(async (member) => {
      if (!member.githubUsername) {
        return member;
      }

      try {
        const response = await fetch(`https://api.github.com/users/${member.githubUsername}`);
        if (!response.ok) {
          return member;
        }
        const data = await response.json();
        return {
          ...member,
          githubProfile: {
            publicRepos: data.public_repos,
            followers: data.followers,
            profileUrl: data.html_url,
          },
        };
      } catch (error) {
        return member;
      }
    })
  );

  return enriched;
}
