import { ArrowSquareOut, GenderFemale, GenderMale } from '@phosphor-icons/react';
import { INFLUENCER_PROFILE_URL } from './influencerProfiles.js';

/**
 * Profile header at the top of each reviewer card in Card view. Cards of the same Influencer
 * profile repeat its name and show their "n / N" position, so a group stays recognisable when
 * its cards wrap onto the next row. Selection is per card only.
 */
export function ReviewerCardGroupStrip({ group, position, total }) {
  const { profile } = group;
  const groupName = profile ? profile.name : 'ไม่มี Influencer Profile';
  const demo = profile
    ? `${profile.gender || '-'} · ${profile.age === '' ? '-' : `${profile.age} ปี`}`
    : 'Social ที่ยังไม่ผูกกับ Profile';
  const GenderIcon =
    profile?.gender === 'MALE' ? GenderMale : profile?.gender === 'FEMALE' ? GenderFemale : null;
  return (
    <div className={`reviewer-card-group-strip ${profile ? '' : 'is-unprofiled'}`}>
      <div className="reviewer-card-group-identity">
        {profile ? (
          <a
            className="influencer-profile-link"
            href={INFLUENCER_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`เปิดโปรไฟล์ ${profile.name} ในแท็บใหม่`}
          >
            <strong>{profile.name}</strong>
            <ArrowSquareOut size={14} aria-hidden="true" />
          </a>
        ) : (
          <strong>{groupName}</strong>
        )}
        <span className="reviewer-card-group-demo">
          {GenderIcon && <GenderIcon weight="bold" size={13} aria-hidden="true" />}
          {demo}
        </span>
      </div>
      <span
        className="reviewer-card-group-position"
        aria-label={`social ที่ ${position} จาก ${total} ของ ${groupName}`}
      >
        {position} / {total}
      </span>
    </div>
  );
}
