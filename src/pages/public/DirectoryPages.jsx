import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import PersonGrid from '../../components/common/PersonGrid';

function usePublicList(endpoint) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(endpoint)
      .then((res) => setItems(res.data || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [endpoint]);

  return { items, loading };
}

export function BoardOfDirectorsPage() {
  const { items, loading } = usePublicList('/public/board-of-directors');
  return (
    <PersonGrid
      subtitle="Directors"
      title="BOARD OF DIRECTORS"
      items={items}
      loading={loading}
      folder="boardOfDirectors"
    />
  );
}

export function FormerDirectorsPage() {
  const { items, loading } = usePublicList('/public/former-directors');
  return (
    <PersonGrid
      subtitle="Directors"
      title="FORMER DIRECTORS"
      items={items}
      loading={loading}
      folder="formerDirectors"
    />
  );
}

export function TrustMembersPage() {
  const { items, loading } = usePublicList('/public/trust-members');
  return (
    <PersonGrid
      subtitle="Administration"
      title="TRUST MEMBERS"
      items={items}
      loading={loading}
      folder="trustmembers"
    />
  );
}

export function SistersPage() {
  const { items, loading } = usePublicList('/public/sisters');
  return (
    <PersonGrid
      subtitle="CMC Congregation"
      title="SISTERS WHO WORKED HERE"
      items={items}
      loading={loading}
      folder="sistersWhoWorkedHere"
      showDates
    />
  );
}

export function CaretakersPage() {
  const { items, loading } = usePublicList('/public/caretakers');
  return (
    <PersonGrid
      subtitle="Staff"
      title="CARETAKERS AND OFFICE STAFFS"
      items={items}
      loading={loading}
      folder="caretakersAndOfficeStaffs"
      imageField="photo"
    />
  );
}

export function BirthdaysPage() {
  const { items, loading } = usePublicList('/public/birthdays');
  return (
    <PersonGrid
      subtitle="Celebrations"
      title="TODAY'S BIRTHDAYS"
      items={items}
      loading={loading}
      folder="inmates"
      imageField="photo"
      emptyMessage="No inmate birthdays today. Check back tomorrow to celebrate with our residents!"
    />
  );
}
